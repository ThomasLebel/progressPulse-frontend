import { formatExerciseGoal, formatSetsAndReps } from "../../../components/ExerciseRow";
import { WorkoutExerciseCreation } from "../../../reducers/workoutCreation/workoutCreation.types";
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

/** « Ajouté · 4 × 10 », ou « Ajouté · 15 min · niveau 5 » pour le cardio. */
export function formatAddedExercise(exercise: WorkoutExerciseCreation): string {
  const { customSets, muscleGroup } = exercise;
  const goal =
    muscleGroup === "Cardio"
      ? formatExerciseGoal(exercise, true)
      : formatSetsAndReps(customSets);
  return `Ajouté · ${goal}`;
}
