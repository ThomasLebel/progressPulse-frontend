import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { addWorkoutInformation, resetCurrentWorkout } from "../../../reducers/currentWorkout";
import { RootState } from "../../../reducers/store.types";
import { useSession } from "../../../services/currentSession";
import { cancelTimerNotifications } from "../../../utils/notifications";
import { calculateWorkoutDuration, formatExerciseCount } from "../../tabs/HomeScreen/homeScreen.service";
import {
  formatCompletedCount,
  getExerciseProgress,
  groupExercisesByMuscleGroup,
} from "./startWorkout.service";

type Navigation = NativeStackNavigationProp<RootStackParamList>;

/** Popups de confirmation de l'écran. */
type Confirmation = "stop" | "delete" | "replaceSession";

/** Séance avant et pendant son exécution : contenu, avancement et navigation. */
export function useStartWorkout(navigation: Navigation, workoutID: string) {
  const dispatch = useDispatch();
  const { workout, exercises, isInProgress } = useSession(workoutID);
  const token = useSelector((state: RootState) => state.user.value.token);
  const currentWorkout = useSelector((state: RootState) => state.currentWorkout.value);
  const otherSessionName = useSelector(
    (state: RootState) => state.workouts.value.find((w) => w._id === currentWorkout.workout)?.name,
  );
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const getProgress = (exercise: (typeof exercises)[number]) =>
    isInProgress ? getExerciseProgress(exercise, currentWorkout.performances) : undefined;
  const completedCount = exercises.filter((e) => getProgress(e)?.type === "completed").length;

  const startSession = () => {
    dispatch(addWorkoutInformation({ userToken: token as string, workoutID }));
  };

  const getSubtitle = () => {
    if (isInProgress) return formatCompletedCount(completedCount, exercises.length);
    const count = formatExerciseCount(exercises.length);
    return exercises.length === 0
      ? count
      : `${count} · ${calculateWorkoutDuration(exercises)} min`;
  };

  return {
    workout,
    isInProgress,
    getProgress,
    exercisesByGroup: groupExercisesByMuscleGroup(exercises),
    isEmpty: exercises.length === 0,
    subtitle: getSubtitle(),
    otherSessionName,

    confirmation,
    askConfirmation: setConfirmation,
    closeConfirmation: () => setConfirmation(null),

    start() {
      if (currentWorkout.workout) setConfirmation("replaceSession");
      else startSession();
    },

    /** Abandonne l'autre séance en cours, puis commence celle-ci. */
    replaceSession() {
      dispatch(resetCurrentWorkout());
      cancelTimerNotifications();
      startSession();
      setConfirmation(null);
    },

    stop() {
      dispatch(resetCurrentWorkout());
      cancelTimerNotifications();
      setConfirmation(null);
    },

    goToEnding: () => navigation.navigate("workoutEnding", { workoutID }),
    goHome: () => navigation.navigate("TabNavigator", { screen: "Home" }, { pop: true }),
    openExercise: (exerciseID: string) => navigation.navigate("exercice", { exerciseID, workoutID }),
    replaceExercise: (exerciseID: string) =>
      navigation.navigate("replaceExercise", { workoutID, exerciseID }),
    addExercise: () =>
      navigation.navigate("muscleGroup", { isWorkoutAlreadyCreated: true, workoutID }),
  };
}
