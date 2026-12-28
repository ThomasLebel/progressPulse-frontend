/** « 1 exercice », « 6 exercices ». */
export function formatExerciseCount(count: number): string {
  return `${count} ${count > 1 ? "exercices" : "exercice"}`;
}
