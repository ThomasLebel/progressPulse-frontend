import { useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { useSessionExercise } from "../../../../services/currentSession";

/** Données de l'exercice en cours : objectif, valeurs pré-saisies et avancement. */
export function useCurrentExercise(workoutID: string, exerciseID: string) {
  const performance = useSelector((state: RootState) =>
    state.currentWorkout.value.performances.find((e) => e.exercise === exerciseID),
  );
  const selected = useSessionExercise(workoutID, exerciseID)!;

  // Valeurs pré-saisies : la dernière série faite, sinon l'objectif du programme.
  const goal = selected.customSets[0];
  const lastSet = performance?.sets[performance.sets.length - 1];

  return {
    name: selected.exercise.name,
    isCardio: selected.exercise.muscleGroupe === "Cardio",
    goalTime: selected.rest,
    goalWeight: goal.weight,
    initialReps: lastSet?.reps ?? goal.reps,
    initialWeight: lastSet?.weight ?? goal.weight,
    nbSets: selected.customSets.length,
    doneSets: performance?.sets.length ?? 0,
  };
}
