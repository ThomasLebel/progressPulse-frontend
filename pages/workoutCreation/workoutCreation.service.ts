/** « 1 exercice », « 6 exercices ». */
export function formatExerciseCount(count: number): string {
  return `${count} ${count > 1 ? "exercices" : "exercice"}`;
}

/** Bouton principal des écrans où l'on choisit les exercices. */
export function getFinishButtonLabel(isWorkoutAlreadyCreated: boolean): string {
  return isWorkoutAlreadyCreated ? "Retourner à ma séance" : "Voir le récap";
}
