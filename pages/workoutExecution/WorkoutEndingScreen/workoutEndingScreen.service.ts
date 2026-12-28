import { CurrentWorkoutState } from "../../../reducers/currentWorkout/currentWorkout.types";

export interface WorkoutEndingPayload extends Omit<CurrentWorkoutState, "exercises"> {
  note: number;
  ressenti: string;
}

/**
 * Construit l'objet payload à envoyer à l'API pour enregistrer la séance.
 */
export function buildWorkoutPayload(
  currentWorkout: CurrentWorkoutState,
  note: number,
  ressenti: string
): WorkoutEndingPayload {
  // `exercises` ne sert qu'au téléphone : l'historique garde les séries réellement faites.
  const { exercises: _exercises, ...workout } = currentWorkout;
  return { ...workout, note, ressenti };
}
