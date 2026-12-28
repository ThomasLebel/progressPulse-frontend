import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { useSessionExercise } from "../../../services/currentSession";
import { getGoalMetrics, getInstructionSteps, getLastPerformances } from "./exercice.service";

type ExerciceNavigationProp = NativeStackNavigationProp<RootStackParamList, "exercice">;
type ExerciceRouteProp = RouteProp<RootStackParamList, "exercice">;

export function useExercice(navigation: ExerciceNavigationProp, route: ExerciceRouteProp) {
  const { workoutID, exerciseID } = route.params;

  const performances = useSelector((state: RootState) => state.currentWorkout.value.performances);
  const history = useSelector((state: RootState) => state.workoutsHistory.value);

  const selected = useSessionExercise(workoutID, exerciseID)!;
  const { name, muscleGroupe, description } = selected.exercise;
  const isCardio = muscleGroupe === "Cardio";
  const doneSets = performances.find((e) => e.exercise === exerciseID)?.sets.length ?? 0;
  const currentSet = doneSets + 1;

  const lastPerformances = useMemo(
    () => getLastPerformances(history, workoutID, exerciseID),
    [history, workoutID, exerciseID],
  );

  return {
    exerciseID,
    name,
    muscleGroup: muscleGroupe,
    isCardio,
    currentSet,
    metrics: getGoalMetrics(selected, currentSet, isCardio),
    instructions: getInstructionSteps(description),
    lastPerformances,

    goBack: () => navigation.navigate("startWorkout", { workoutID }, { pop: true }),
    goToTimer: () => navigation.navigate("timer", { exerciseID, workoutID }),
  };
}
