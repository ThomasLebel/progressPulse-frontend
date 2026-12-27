import { Exercise } from "../../../shared/types";

/** Exercices d'un groupe musculaire, triés par nom. */
export function getExercisesByMuscle(
  exercises: Exercise[],
  muscleGroup: string
): Exercise[] {
  return exercises
    .filter(
      (exercise) =>
        exercise.muscleGroupe.toLowerCase() === muscleGroup.toLowerCase()
    )
    .sort((a, b) => a.name.localeCompare(b.name));
}
