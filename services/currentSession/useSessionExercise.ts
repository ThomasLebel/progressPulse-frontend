import { useRef } from "react";
import { useSession } from "./useSession";

/**
 * Un exercice de la séance. Garde sa dernière valeur connue : un écran encore monté sous un
 * autre ne plante pas quand l'exercice temporaire disparaît en fin de séance.
 */
export function useSessionExercise(workoutID: string, exerciseID: string) {
  const { exercises } = useSession(workoutID);
  const found = exercises.find((e) => e.exercise._id === exerciseID);
  const lastFound = useRef(found);
  if (found) lastFound.current = found;
  return lastFound.current;
}
