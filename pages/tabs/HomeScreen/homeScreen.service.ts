import { CurrentPerformance } from "../../../reducers/currentWorkout/currentWorkout.types";
import { WorkoutExercise } from "../../../shared/types";

/**
 * Calcule la durée estimée d'une séance en minutes.
 * Pour chaque exercice : (séries × repos + séries × 30s) / 60
 */
export function calculateWorkoutDuration(exercises: WorkoutExercise[]): number {
  let total = 0;
  for (let i = 0; i < exercises.length; i++) {
    total +=
      (exercises[i].customSets.length * exercises[i].rest +
        exercises[i].customSets.length * 30) /
      60;
  }
  return Math.round(total);
}

/**
 * Formate le nombre d'exercices avec accord singulier/pluriel.
 */
export function formatExerciseCount(count: number): string {
  return count === 1 ? `${count} exercice` : `${count} exercices`;
}

/** Un exercice est terminé quand toutes ses séries sont enregistrées. */
export function countCompletedExercises(
  exercises: WorkoutExercise[],
  performances: CurrentPerformance[],
): number {
  return exercises.filter(({ exercise, customSets }) => {
    const performance = performances.find((p) => p.exercise === exercise._id);
    return !!performance && performance.sets.length >= customSets.length;
  }).length;
}
