import { useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { useSession } from "../../../services/currentSession";
import { formatExerciseCount, getFinishButtonLabel } from "../workoutCreation.service";

type MuscleGroupNavProp = NativeStackNavigationProp<RootStackParamList, "muscleGroup">;
type MuscleGroupRouteProp = RouteProp<RootStackParamList, "muscleGroup">;

export function useMuscleGroupScreen(
  navigation: MuscleGroupNavProp,
  route: MuscleGroupRouteProp
) {
  const { isWorkoutAlreadyCreated = false, workoutID = null } = route.params || {};

  const workoutCreationLength = useSelector(
    (state: RootState) => state.workoutCreation.value.exercises.length
  );
  const session = useSession(workoutID);

  const exercisesLength = isWorkoutAlreadyCreated
    ? session.exercises.length
    : workoutCreationLength;

  const exerciseCount = `${formatExerciseCount(exercisesLength)} ${
    isWorkoutAlreadyCreated ? "dans ta séance" : exercisesLength > 1 ? "choisis" : "choisi"
  }`;

  const handleFinish = () => {
    if (!isWorkoutAlreadyCreated) {
      navigation.navigate("workoutSummary", { backTo: "muscleGroup" });
    } else {
      navigation.navigate("startWorkout", { workoutID: workoutID! }, { pop: true });
    }
  };

  const handleNavigateToExercice = (name: string) => {
    navigation.navigate("exercicesChoices", { name, isWorkoutAlreadyCreated, workoutID });
  };

  const handleBack = () => {
    if (isWorkoutAlreadyCreated) return handleFinish();
    navigation.navigate("WorkoutType", undefined, { pop: true });
  };

  return {
    exerciseCount,
    finishButtonLabel: getFinishButtonLabel(isWorkoutAlreadyCreated),
    handleFinish,
    handleNavigateToExercice,
    handleBack,
  };
}
