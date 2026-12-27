import {
  CurrentWorkoutState,
  SessionExercise,
} from "../../reducers/currentWorkout/currentWorkout.types";
import { Workout, WorkoutExercise } from "../../shared/types";

/** Exercices à faire : ceux de la séance en cours si elle a été modifiée, sinon ceux du programme. */
export function getSessionExercises(
  workout: Workout | undefined,
  currentWorkout: CurrentWorkoutState,
): SessionExercise[] {
  if (!workout) return [];
  if (currentWorkout.workout === workout._id && currentWorkout.exercises) {
    return currentWorkout.exercises;
  }
  return workout.exercises.map((exercise) => ({
    ...exercise,
    programExerciseID: exercise.exercise._id,
  }));
}

/** Ajoute l'exercice à la suite, sauf s'il est déjà dans la séance. */
export function addToSession(
  exercises: SessionExercise[],
  added: WorkoutExercise,
  isInProgram: boolean,
): SessionExercise[] {
  if (exercises.some((e) => e.exercise._id === added.exercise._id)) {
    return exercises;
  }
  return [
    ...exercises,
    isInProgram ? { ...added, programExerciseID: added.exercise._id } : added,
  ];
}

/**
 * Met le nouvel exercice à la place de l'ancien. Pour un remplacement temporaire, il garde
 * le lien vers le programme : un second remplacement peut ainsi être définitif.
 */
export function replaceInSession(
  exercises: SessionExercise[],
  replacedID: string,
  replacement: WorkoutExercise,
  isInProgram: boolean,
): SessionExercise[] {
  return exercises.map((exercise) =>
    exercise.exercise._id === replacedID
      ? {
          ...replacement,
          programExerciseID: isInProgram
            ? replacement.exercise._id
            : exercise.programExerciseID,
        }
      : exercise,
  );
}
