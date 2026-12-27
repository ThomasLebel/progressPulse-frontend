import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import {
  addWorkoutName,
  removeExercise,
  resetWorkoutCreation,
  updateCustomSets,
} from "../../../reducers/workoutCreation";
import { addWorkout } from "../../../reducers/workouts";
import { saveWorkout, SaveWorkoutResponse } from "./workoutSummaryScreen.api";
import {
  buildCustomSets,
  buildWorkoutPayload,
  convertRestForStorage,
  getSaveWorkoutError,
  groupExercisesByMuscleGroup,
  SaveWorkoutError,
} from "./workoutSummaryScreen.service";

type WorkoutSummaryNavProp = NativeStackNavigationProp<
  RootStackParamList,
  "workoutSummary"
>;
type WorkoutSummaryRouteProp = RouteProp<RootStackParamList, "workoutSummary">;

export function useWorkoutSummaryScreen(
  navigation: WorkoutSummaryNavProp,
  route: WorkoutSummaryRouteProp,
) {
  const { backTo, name } = route.params || {};

  const [modalCustomSetsVisible, setModalCustomSetsVisible] = useState(false);
  const [modalTitleVisible, setModalTitleVisible] = useState(false);
  const [exerciseName, setExerciseName] = useState("");
  const [exerciseID, setExerciseID] = useState("");
  const [charge, setCharge] = useState("");
  const [nbSets, setNbSets] = useState("");
  const [nbReps, setNbReps] = useState("");
  const [restMinutes, setRestMinutes] = useState("1");
  const [restSeconds, setRestSeconds] = useState("00");
  const [emptyFields, setEmptyFields] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("");
  const [saveError, setSaveError] = useState<SaveWorkoutError | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const isSavingRef = useRef(false); // à jour tout de suite, contrairement au state : pas de double envoi
  const [selectedIcon, setSelectedIcon] = useState("dumbbell");

  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.value);
  const workout = useSelector(
    (state: RootState) => state.workoutCreation.value,
  );

  const groupedExercises = groupExercisesByMuscleGroup(workout.exercises);

  const closeModalCustomSets = () => {
    setModalCustomSetsVisible(false);
    setExerciseName("");
    setExerciseID("");
    setMuscleGroup("");
    setCharge("");
    setNbReps("");
    setNbSets("");
    setRestMinutes("");
    setRestSeconds("");
  };

  const openModalCustomSets = (
    exerciseName: string,
    exerciseID: string,
    charge: number,
    nbReps: number,
    nbSets: number,
    restMinutes: number,
    restSeconds: number,
    muscleGroup: string,
  ) => {
    setExerciseName(exerciseName);
    setExerciseID(exerciseID);
    setCharge(charge.toString());
    setNbReps(nbReps.toString());
    setNbSets(nbSets.toString());
    setRestMinutes(restMinutes.toString());
    setRestSeconds(restSeconds.toString());
    setModalCustomSetsVisible(true);
    setMuscleGroup(muscleGroup);
  };

  const handleDelete = (exerciseID: string) => {
    dispatch(removeExercise(exerciseID));
  };

  const updateExercise = () => {
    if (!charge || !nbSets || !nbReps || !restSeconds || !restMinutes) {
      setEmptyFields(true);
      return;
    }
    setEmptyFields(false);
    const customSets = buildCustomSets(nbSets, charge, nbReps);
    const restConverted = convertRestForStorage(
      restMinutes,
      restSeconds,
      muscleGroup,
    );
    const exerciseToUpdate = {
      exerciseID,
      newSets: customSets,
      rest: restConverted,
    };
    dispatch(updateCustomSets(exerciseToUpdate));
    closeModalCustomSets();
  };

  const closeModalTitle = () => {
    // Pendant l'envoi, la modale reste ouverte pour garder la saisie en cas d'échec.
    if (isSavingRef.current) return;
    setSaveError(null);
    setModalTitleVisible(false);
  };

  const setSaving = (value: boolean) => {
    isSavingRef.current = value;
    setIsSaving(value);
  };

  const showSaveError = (error: SaveWorkoutError) => {
    setSaveError(error);
    setSaving(false);
  };

  const handleSubmit = async () => {
    if (isSavingRef.current) return;
    if (!workoutName) {
      setEmptyFields(true);
    } else {
      setEmptyFields(false);
      dispatch(addWorkoutName(workoutName));
      const payload = buildWorkoutPayload(
        user.token as string,
        workoutName,
        workout.exercises,
        selectedIcon,
      );
      setSaveError(null);
      setSaving(true);
      let data: SaveWorkoutResponse;
      try {
        data = await saveWorkout(payload);
      } catch {
        showSaveError("notSaved");
        return;
      }
      if (data.result === true && data.userWorkout) {
        const workoutToAddToStore = {
          _id: data.userWorkout._id,
          name: data.userWorkout.name,
          exercises: data.userWorkout.exercises,
          image: data.userWorkout.image,
        };
        dispatch(addWorkout(workoutToAddToStore));
        setModalTitleVisible(false);
        dispatch(resetWorkoutCreation());
        navigation.navigate("TabNavigator", { screen: "Home" }, { pop: true });
        setSaving(false);
      } else {
        showSaveError(getSaveWorkoutError(data.error));
      }
    }
  };

  return {
    backTo,
    name,
    modalCustomSetsVisible,
    modalTitleVisible,
    openModalTitle: () => setModalTitleVisible(true),
    closeModalTitle,
    exerciseName,
    muscleGroup,
    charge,
    setCharge,
    nbSets,
    setNbSets,
    nbReps,
    setNbReps,
    restMinutes,
    setRestMinutes,
    restSeconds,
    setRestSeconds,
    emptyFields,
    workoutName,
    setWorkoutName,
    selectedIcon,
    setSelectedIcon,
    saveError,
    isSaving,
    groupedExercises,
    closeModalCustomSets,
    openModalCustomSets,
    handleDelete,
    updateExercise,
    handleSubmit,
  };
}
