import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import {
  addWorkoutName,
  resetWorkoutCreation,
} from "../../../reducers/workoutCreation";
import { addWorkout } from "../../../reducers/workouts";
import { useCreatedExerciseEdition } from "../hooks/useCreatedExerciseEdition";
import { saveWorkout, SaveWorkoutResponse } from "./workoutSummaryScreen.api";
import {
  buildWorkoutPayload,
  getNameError,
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

  const edition = useCreatedExerciseEdition();
  const [isNameSheetOpen, setIsNameSheetOpen] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const [isNameMissing, setIsNameMissing] = useState(false);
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

  const handleBack = () => {
    navigation.navigate(
      backTo as keyof RootStackParamList,
      { name } as never,
      { pop: true },
    );
  };

  const handleChooseExercises = () => {
    navigation.navigate("muscleGroup", undefined, { pop: true });
  };

  const clearErrors = () => {
    setIsNameMissing(false);
    setSaveError(null);
  };

  const changeWorkoutName = (text: string) => {
    clearErrors();
    setWorkoutName(text);
  };

  const closeNameSheet = () => {
    // Pendant l'envoi, la popup reste ouverte pour garder la saisie en cas d'échec.
    if (isSavingRef.current) return;
    clearErrors();
    setIsNameSheetOpen(false);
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
      setIsNameMissing(true);
    } else {
      setIsNameMissing(false);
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
        setIsNameSheetOpen(false);
        dispatch(resetWorkoutCreation());
        navigation.navigate("TabNavigator", { screen: "Home" }, { pop: true });
        setSaving(false);
      } else {
        showSaveError(getSaveWorkoutError(data.error));
      }
    }
  };

  return {
    edition,
    groupedExercises,
    isEmpty: workout.exercises.length === 0,
    handleBack,
    handleChooseExercises,
    isNameSheetOpen,
    openNameSheet: () => setIsNameSheetOpen(true),
    closeNameSheet,
    workoutName,
    changeWorkoutName,
    selectedIcon,
    setSelectedIcon,
    nameError: getNameError(isNameMissing, saveError),
    hasSaveFailed: saveError === "notSaved",
    isSaving,
    handleSubmit,
  };
}
