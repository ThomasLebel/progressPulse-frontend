import { COLORS } from "../../../constants/theme";
import { CurrentWorkoutState } from "../../../reducers/currentWorkout/currentWorkout.types";

export interface StarData {
  color: string;
  name: string;
}

/**
 * Génère les données d'affichage pour les étoiles de notation.
 */
export function buildStarsData(personnalNote: number): StarData[] {
  const stars: StarData[] = [];
  for (let star = 0; star < 5; star++) {
    stars.push({
      color: star < personnalNote ? COLORS.primary : "#ffffff",
      name: star < personnalNote ? "star" : "star-o",
    });
  }
  return stars;
}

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
