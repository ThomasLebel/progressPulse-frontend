import { CustomSet } from '../../../shared/types';
import { WorkoutExerciseCreation } from '../../../reducers/workoutCreation/workoutCreation.types';

export type SaveWorkoutError = 'nameTaken' | 'notSaved';

export interface WorkoutPayload {
  userToken: string;
  name: string;
  exercices: {
    exercise: string;
    rest: number;
    customSets: CustomSet[];
    weightStep?: number;
  }[];
  image: string;
}

export function groupExercisesByMuscleGroup(
  exercises: WorkoutExerciseCreation[],
): Record<string, WorkoutExerciseCreation[]> {
  return exercises.reduce(
    (groups, exercise) => {
      const { muscleGroup } = exercise;
      if (!groups[muscleGroup]) {
        groups[muscleGroup] = [];
      }
      groups[muscleGroup].push(exercise);
      return groups;
    },
    {} as Record<string, WorkoutExerciseCreation[]>,
  );
}

export function buildWorkoutPayload(
  userToken: string,
  workoutName: string,
  exercises: WorkoutExerciseCreation[],
  imageName: string,
): WorkoutPayload {
  const exercices = exercises.map((exercise) => ({
    exercise: exercise.exercise,
    rest: exercise.rest,
    customSets: exercise.customSets,
    weightStep: exercise.weightStep,
  }));
  return {
    userToken,
    name: workoutName,
    exercices,
    image: imageName,
  };
}

/** Distingue un nom déjà pris des autres refus du serveur. */
export function getSaveWorkoutError(serverError?: string): SaveWorkoutError {
  return serverError === 'Workout name already exist' ? 'nameTaken' : 'notSaved';
}

/** Message sous le champ du nom, vide ou déjà pris. */
export function getNameError(
  isNameMissing: boolean,
  saveError: SaveWorkoutError | null,
): string | undefined {
  if (isNameMissing) return 'Saisis un nom pour ta séance.';
  if (saveError === 'nameTaken') return 'Tu as déjà une séance avec ce nom. Choisis-en un autre.';
}
