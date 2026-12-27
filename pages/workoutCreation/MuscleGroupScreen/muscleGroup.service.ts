export function getFinishButtonLabel(isWorkoutAlreadyCreated: boolean): string {
  return isWorkoutAlreadyCreated ? "Retourner à ma séance" : "Voir le récap";
}

export function getFinishButtonWidth(isWorkoutAlreadyCreated: boolean): number {
  return isWorkoutAlreadyCreated ? 280 : 150;
}
