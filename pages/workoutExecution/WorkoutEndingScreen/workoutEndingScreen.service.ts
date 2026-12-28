import {
  CurrentWorkoutState,
  SessionExercise,
} from "../../../reducers/currentWorkout/currentWorkout.types";
import { areSetsDone, countMisses } from "../../../services/progression";

export interface WorkoutEndingPayload
  extends Omit<CurrentWorkoutState, "exercises" | "updatedGoals" | "weightSteps"> {
  note: number;
  ressenti: string;
  missedCounts: Record<string, number>;
}

/**
 * Séances de suite loin de l'objectif, pour chaque exercice du programme terminé.
 * Un exercice pas fini ne compte pas : il a pu manquer de temps.
 */
export function getMissedCounts(
  exercises: SessionExercise[],
  { performances, updatedGoals = [] }: CurrentWorkoutState,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const exercise of exercises) {
    const { _id } = exercise.exercise;
    const doneSets = performances.find((performance) => performance.exercise === _id)?.sets;
    if (exercise.programExerciseID !== _id || updatedGoals.includes(_id)) continue;
    if (doneSets && areSetsDone(exercise, doneSets)) counts[_id] = countMisses(exercise, doneSets);
  }
  return counts;
}

/**
 * Construit l'objet payload à envoyer à l'API pour enregistrer la séance.
 */
export function buildWorkoutPayload(
  currentWorkout: CurrentWorkoutState,
  note: number,
  ressenti: string,
  missedCounts: Record<string, number>,
): WorkoutEndingPayload {
  // Utiles au téléphone seulement : l'historique garde les séries réellement faites.
  const {
    exercises: _exercises,
    updatedGoals: _updatedGoals,
    weightSteps: _weightSteps,
    ...workout
  } = currentWorkout;
  return { ...workout, note, ressenti, missedCounts };
}
