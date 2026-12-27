import { useSelector } from "react-redux";

import { RootState } from "../../../../reducers/store.types";

/** Données de l'exercice en cours : objectifs, numéro de série, type. */
export function useCurrentExercise(workoutID: string, exerciseID: string) {
  const workouts = useSelector((state: RootState) => state.workouts.value);
  const currentWorkout = useSelector(
    (state: RootState) => state.currentWorkout.value,
  );

  const workout = workouts.find((w) => w._id === workoutID);
  const selected = workout!.exercises.find(
    (e) => e.exercise._id === exerciseID,
  )!;
  const performance = currentWorkout.performances.find(
    (e) => e.exercise === exerciseID,
  );

  return {
    name: selected.exercise.name,
    isCardio: selected.exercise.muscleGroupe === "Cardio",
    restTime: selected.rest,
    repsGoal: selected.customSets[0].reps,
    weightGoal: selected.customSets[0].weight,
    nbSets: selected.customSets.length,
    currentSet: performance ? performance.sets.length + 1 : 1,
  };
}
