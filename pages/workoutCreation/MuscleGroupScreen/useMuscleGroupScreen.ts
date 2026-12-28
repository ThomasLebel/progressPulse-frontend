import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { formatExerciseCount } from "../workoutCreation.service";

type MuscleGroupNavProp = NativeStackNavigationProp<RootStackParamList, "muscleGroup">;

export function useMuscleGroupScreen(navigation: MuscleGroupNavProp) {
  const count = useSelector((state: RootState) => state.workoutCreation.value.exercises.length);

  return {
    exerciseCount: `${formatExerciseCount(count)} ${count > 1 ? "choisis" : "choisi"}`,
    handleFinish: () => navigation.navigate("workoutSummary", { backTo: "muscleGroup" }),
    handleNavigateToExercice: (name: string) => navigation.navigate("exercicesChoices", { name }),
    handleBack: () => navigation.navigate("WorkoutType", undefined, { pop: true }),
  };
}
