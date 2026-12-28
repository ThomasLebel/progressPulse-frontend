import { SessionExercise } from "../../../reducers/currentWorkout/currentWorkout.types";
import { PerformanceSet, WorkoutHistory } from "../../../shared/types";
import { formatDecimal, formatDuration, formatKilos } from "../../../utils/format";

const MAX_PERFORMANCES = 10;

export interface ExercisePerformance {
  date: string;
  sets: PerformanceSet[];
}

/** Découpe la description en étapes, une par phrase. */
export function getInstructionSteps(description = ""): string[] {
  return description
    .split(/(?<=[.!?])\s+/)
    .map((step) => step.trim())
    .filter(Boolean);
}

/** Les 10 dernières fois où l'exercice a été fait dans cette séance, la plus récente d'abord. */
export function getLastPerformances(
  history: WorkoutHistory[],
  workoutID: string,
  exerciseID: string,
): ExercisePerformance[] {
  return history
    .filter((workout) => workout.workoutID === workoutID)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .flatMap(({ date, performances }) =>
      performances
        .filter(({ exercise, sets }) => {
          // `exercise` est null si l'exercice a été supprimé de la base.
          const id = typeof exercise === "string" ? exercise : exercise?._id;
          return id === exerciseID && sets.length > 0;
        })
        .map(({ sets }) => ({ date, sets })),
    )
    .slice(0, MAX_PERFORMANCES);
}

/** « 18 déc. » */
export function formatShortDate(date: string): string {
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

/** « 10 × 26 kg », ou « 20 min · niveau 6 » pour le cardio. */
export function formatSet({ reps, weight, rest }: PerformanceSet, isCardio: boolean): string {
  if (isCardio) return `${formatDuration(rest)} · niveau ${formatDecimal(weight)}`;
  return weight > 0 ? `${reps} × ${formatKilos(weight)}` : `${reps} répétitions`;
}

/** Série en cours et objectif, pour le bandeau de chiffres. */
export function getGoalMetrics(
  { customSets, rest }: SessionExercise,
  currentSet: number,
  isCardio: boolean,
) {
  const { reps, weight } = customSets[Math.min(currentSet, customSets.length) - 1];
  const set = { label: "Série", value: `${currentSet} / ${customSets.length}` };
  return isCardio
    ? [
        set,
        { label: "Durée", value: formatDuration(rest) },
        { label: "Résistance", value: formatDecimal(weight) },
      ]
    : [
        set,
        { label: "Répétitions", value: String(reps) },
        { label: "Charge", value: formatKilos(weight) },
      ];
}
