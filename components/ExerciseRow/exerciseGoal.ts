import { CustomSet } from "../../shared/types";
import { formatDecimal, formatDuration } from "../../utils/format";

interface ExerciseGoal {
  customSets: CustomSet[];
  /** En secondes. Pour le cardio, c'est la durée. */
  rest: number;
}

/** « 10 », ou « 8 à 10 » si les valeurs diffèrent. */
function formatRange(values: number[]): string {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? formatDecimal(min) : `${formatDecimal(min)} à ${formatDecimal(max)}`;
}

/** « 3 × 10 », ou « 3 × 8 à 10 ». */
export function formatSetsAndReps(customSets: CustomSet[]): string {
  return `${customSets.length} × ${formatRange(customSets.map(({ reps }) => reps))}`;
}

/** « 3 × 10 · 26 kg · 1 min 30 », ou « 20 min · niveau 6 » pour le cardio. */
export function formatExerciseGoal({ customSets, rest }: ExerciseGoal, isCardio: boolean): string {
  if (isCardio) {
    return `${formatDuration(rest)} · niveau ${formatDecimal(customSets[0]?.weight ?? 0)}`;
  }

  const parts = [customSets.length > 0 ? formatSetsAndReps(customSets) : "0 × 0"];
  const weights = customSets.map(({ weight }) => weight);
  if (weights.some((weight) => weight > 0)) parts.push(`${formatRange(weights)}\u00A0kg`);
  if (rest > 0) parts.push(formatDuration(rest));
  return parts.join(" · ");
}
