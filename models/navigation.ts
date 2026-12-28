import { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Weight: undefined;
  ProgressStats: undefined;
  Home: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Signin: undefined;
  passwordForgotten: undefined;
  Signup: undefined;
  TabNavigator: NavigatorScreenParams<TabParamList> | undefined;
  song: undefined;
  WorkoutType: undefined;
  WorkoutDifficulty: undefined;
  workoutChoice: { name: string };
  workoutSummary: { backTo: string; name?: string; categorie?: Record<string, unknown> };
  muscleGroup: undefined;
  exercicesChoices: { name: string };
  /** `finishedExerciseID` : exercice qui vient d'être terminé, pour féliciter si l'objectif est dépassé. */
  startWorkout: { workoutID: string; finishedExerciseID?: string };
  exercice: { exerciseID: string; workoutID: string };
  addExercise: { workoutID: string };
  replaceExercise: { exerciseID: string; workoutID: string };
  timer: { exerciseID: string; workoutID: string };
  workoutEnding: { workoutID: string };
  historyWorkout: { workoutName: string };
  history: undefined;
  exerciseStats: { exerciseName: string };
  allExercises: { muscleGroup?: string; title?: string };
  allWorkouts: { workouts?: { name: string; count: number }[] };
  exercisesByMuscle: undefined;
};
