import { useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { getExerciseTimer } from "../../../../reducers/timer";
import { useSessionExercise } from "../../../../services/currentSession";
import { hasVariedSets } from "../../../../utils/exerciseSets";
import { isTimerActive } from "../timerScreen.service";

/** Données de l'exercice en cours : objectif, valeurs pré-saisies et avancement. */
export function useCurrentExercise(workoutID: string, exerciseID: string) {
  const performance = useSelector((state: RootState) =>
    state.currentWorkout.value.performances.find((e) => e.exercise === exerciseID),
  );
  const isResting = useSelector(({ timer, currentWorkout }: RootState) => {
    const state = getExerciseTimer(timer.value, exerciseID);
    const sets = currentWorkout.value.performances.find((e) => e.exercise === exerciseID)?.sets;
    return !!state?.savedSet && isTimerActive(state, sets?.length ?? 0, Date.now());
  });
  const selected = useSessionExercise(workoutID, exerciseID)!;

  const { customSets } = selected;
  const doneSets = performance?.sets.length ?? 0;
  const goal = customSets[Math.min(doneSets, customSets.length - 1)];
  const lastSet = performance?.sets[doneSets - 1];
  // Valeurs pré-saisies : la dernière série faite, sinon l'objectif. Pendant le repos, toujours
  // la série enregistrée. Si l'objectif change selon la série, toujours celui de la suivante.
  const initial = lastSet && (isResting || !hasVariedSets(customSets)) ? lastSet : goal;

  return {
    selected,
    name: selected.exercise.name,
    isCardio: selected.exercise.muscleGroupe === "Cardio",
    goalTime: selected.rest,
    goalWeight: goal.weight,
    initialReps: initial.reps,
    initialWeight: initial.weight,
    nbSets: customSets.length,
    doneSets,
  };
}
