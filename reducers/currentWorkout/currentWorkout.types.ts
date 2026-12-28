import { WorkoutExercise } from "../../shared/types";

export interface PerformanceSetInput {
  weight: number;
  reps: number;
  rest: number;
}

export interface CurrentPerformance {
  exercise: string; // exercise ObjectId
  sets: PerformanceSetInput[];
}

export interface SessionExercise extends WorkoutExercise {
  /** Exercice du programme dont celui-ci occupe la place. Absent s'il a été ajouté pour la séance. */
  programExerciseID?: string;
}

export interface CurrentWorkoutState {
  user: string | null;
  workout: string | null;
  date: string | null;
  note: number | null;
  ressenti: string | null;
  performances: CurrentPerformance[];
  /** Exercices de la séance, dès qu'elle diffère du programme. Absent : ceux du programme. */
  exercises?: SessionExercise[];
  /** Exercices terminés dont l'objectif a changé depuis : ne plus les comparer au nouveau. */
  updatedGoals?: string[];
  /** Pas de charge choisis au minuteur, par exercice. Absent : celui de l'exercice. */
  weightSteps?: Record<string, number>;
}

export interface SetSessionWeightStepPayload {
  exerciseID: string;
  step: number;
}

export interface AddWorkoutInformationPayload {
  userToken: string;
  workoutID: string;
}

export interface AddExerciseSetPayload {
  exerciseID: string;
  weight: number;
  reps: number;
  rest: number;
}

export interface AddRessentiPayload {
  note: number;
  ressenti: string;
}
