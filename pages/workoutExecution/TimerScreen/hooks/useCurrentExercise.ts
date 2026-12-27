import { useSelector } from "react-redux";

import { RootState } from "../../../../reducers/store.types";
import { useSessionExercise } from "../../../../services/currentSession";

/** Données de l'exercice en cours : valeurs pré-saisies, numéro de série, type. */
export function useCurrentExercise(workoutID: string, exerciseID: string) {
  const currentWorkout = useSelector(
    (state: RootState) => state.currentWorkout.value,
  );

  const selected = useSessionExercise(workoutID, exerciseID)!;
  const performance = currentWorkout.performances.find(
    (e) => e.exercise === exerciseID,
  );

  // Valeurs pré-saisies : la dernière série faite, sinon l'objectif du programme.
  const goal = selected.customSets[0];
  const lastSet = performance?.sets[performance.sets.length - 1];

  return {
    name: selected.exercise.name,
    isCardio: selected.exercise.muscleGroupe === "Cardio",
    restTime: selected.rest,
    initialReps: lastSet?.reps ?? goal.reps,
    initialWeight: lastSet?.weight ?? goal.weight,
    nbSets: selected.customSets.length,
    currentSet: performance ? performance.sets.length + 1 : 1,
  };
}
