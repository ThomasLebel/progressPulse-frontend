import { Exercise } from './exercise.types';

export interface CustomSet {
  weight: number;
  reps: number;
}

export interface WorkoutExercise {
  exercise: Exercise;
  rest: number;
  customSets: CustomSet[];
  /** Pas de charge choisi par l'utilisateur, en kg. Absent : celui de l'exercice. */
  weightStep?: number;
  /** Séances de suite loin de l'objectif actuel. */
  missedCount?: number;
}

export interface Workout {
  _id: string;
  name: string;
  image: string;
  exercises: WorkoutExercise[];
}
