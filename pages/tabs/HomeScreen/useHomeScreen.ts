import { useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { useSession } from "../../../services/currentSession";
import {
  calculateWorkoutDuration,
  countCompletedExercises,
  formatExerciseCount,
} from "./homeScreen.service";

export function useHomeScreen(navigation: NativeStackNavigationProp<RootStackParamList>) {
  const username = useSelector((state: RootState) => state.user.value.username);
  const workouts = useSelector((state: RootState) => state.workouts.value);
  const currentWorkout = useSelector((state: RootState) => state.currentWorkout.value);
  const { workout: startedWorkout, exercises } = useSession(currentWorkout.workout);

  // Absente si la séance commencée n'est pas dans la liste, par exemple celle d'un autre compte.
  const currentSession = startedWorkout && {
    _id: startedWorkout._id,
    name: startedWorkout.name,
    completedExercises: countCompletedExercises(exercises, currentWorkout.performances),
    totalExercises: exercises.length,
  };

  const sessions = workouts
    .filter((workout) => workout._id !== currentSession?._id)
    .map((workout) => ({
      _id: workout._id,
      name: workout.name,
      image: workout.image,
      exerciseCount: formatExerciseCount(workout.exercises.length),
      duration: `${calculateWorkoutDuration(workout.exercises)} min`,
    }));

  const handleAddWorkout = () => navigation.navigate("WorkoutType");

  const handleWorkoutNavigation = (workoutID: string) =>
    navigation.navigate("startWorkout", { workoutID });

  return {
    username,
    isEmpty: workouts.length === 0,
    currentSession,
    sessions,
    handleAddWorkout,
    handleWorkoutNavigation,
  };
}
