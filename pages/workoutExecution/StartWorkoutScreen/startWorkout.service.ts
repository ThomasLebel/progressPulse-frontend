import { ExerciseRowState } from "../../../components/ExerciseRow";
import { CurrentPerformance } from "../../../reducers/currentWorkout/currentWorkout.types";
import { WorkoutExercise } from "../../../shared/types";

export interface ExerciseGroup {
  group: string;
  exercises: WorkoutExercise[];
}

/** Exercices par groupe musculaire, dans l'ordre de la séance. */
export function groupExercisesByMuscleGroup(exercises: WorkoutExercise[]): ExerciseGroup[] {
  const groups = new Map<string, WorkoutExercise[]>();
  for (const exercise of exercises) {
    const { muscleGroupe } = exercise.exercise;
    groups.set(muscleGroupe, [...(groups.get(muscleGroupe) ?? []), exercise]);
  }
  return [...groups].map(([group, exercises]) => ({ group, exercises }));
}

export type ExerciseProgress = Extract<
  ExerciseRowState,
  { type: "started" } | { type: "completed" }
>;

/** `undefined` tant qu'aucune série n'est faite : l'exercice peut encore être remplacé. */
export function getExerciseProgress(
  { exercise, customSets }: WorkoutExercise,
  performances: CurrentPerformance[],
): ExerciseProgress | undefined {
  const doneSets = performances.find((p) => p.exercise === exercise._id)?.sets.length ?? 0;
  const totalSets = customSets.length;
  if (doneSets === 0) return undefined;
  return doneSets >= totalSets
    ? { type: "completed" }
    : { type: "started", doneSets, totalSets };
}

/** « 1 exercice sur 5 » */
export function formatCompletedCount(completed: number, total: number): string {
  return `${completed} ${completed > 1 ? "exercices" : "exercice"} sur ${total}`;
}
