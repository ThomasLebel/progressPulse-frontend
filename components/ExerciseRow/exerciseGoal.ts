import { CustomSet } from "../../shared/types";
import { formatDecimal, formatDuration, formatKilos } from "../../utils/format";

interface ExerciseGoal {
  customSets: CustomSet[];
  /** En secondes. Pour le cardio, c'est la durée. */
  rest: number;
}

/** « 3 × 10 · 26 kg · 1 min 30 », ou « 20 min · niveau 6 » pour le cardio. */
export function formatExerciseGoal({ customSets, rest }: ExerciseGoal, isCardio: boolean): string {
  const { reps, weight } = customSets[0] ?? { reps: 0, weight: 0 };
  if (isCardio) return `${formatDuration(rest)} · niveau ${formatDecimal(weight)}`;

  const parts = [`${customSets.length} × ${reps}`];
  if (weight > 0) parts.push(formatKilos(weight));
  if (rest > 0) parts.push(formatDuration(rest));
  return parts.join(" · ");
}
