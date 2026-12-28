import moment from "moment";
import "moment/locale/fr";
import { formatExerciseGoal } from "../../../components/ExerciseRow";
import {
  Exercise,
  Performance,
  PerformanceSet,
  WorkoutHistory,
} from "../../../shared/types";
import { formatKilos } from "../../../utils/format";
import { SessionPerformance, VolumeChart } from "./ExerciseStatsScreen.types";

const MAX_CHART_POINTS = 20;

/** Un exercice supprimé de la base est un simple identifiant, ou null : il n'a plus de nom. */
function findPerformance(
  workout: WorkoutHistory | undefined,
  exerciseName: string,
): Performance | undefined {
  return workout?.performances?.find(
    ({ exercise }) => typeof exercise !== "string" && exercise?.name === exerciseName,
  );
}

export function getSessionsForExercise(
  history: WorkoutHistory[],
  exerciseName: string,
): WorkoutHistory[] {
  return history
    .filter((workout) => findPerformance(workout, exerciseName))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getMuscleGroup(
  sessions: WorkoutHistory[],
  exerciseName: string,
): string {
  const exercise = findPerformance(sessions[0], exerciseName)?.exercise as Exercise | undefined;
  return exercise?.muscleGroupe ?? "";
}

export function calculateSessionVolume(sets: PerformanceSet[]): number {
  return sets.reduce((acc, set) => acc + (set.reps ?? 0) * (set.weight ?? 0), 0);
}

function getSessionVolume(workout: WorkoutHistory, exerciseName: string): number {
  return calculateSessionVolume(findPerformance(workout, exerciseName)?.sets ?? []);
}

export function getTotalVolume(
  sessions: WorkoutHistory[],
  exerciseName: string,
): number {
  return sessions.reduce(
    (total, workout) => total + getSessionVolume(workout, exerciseName),
    0,
  );
}

export function getAverageVolumePerSession(
  sessions: WorkoutHistory[],
  exerciseName: string,
): number {
  if (sessions.length === 0) return 0;
  return Math.round(getTotalVolume(sessions, exerciseName) / sessions.length);
}

function toSessionPerformance(
  workout: WorkoutHistory,
  exerciseName: string,
): SessionPerformance {
  const sets = findPerformance(workout, exerciseName)?.sets ?? [];
  return {
    date: moment(workout.date).locale("fr").format("D MMM YYYY"),
    sets,
    volume: calculateSessionVolume(sets),
  };
}

/** `sessions` va de la plus ancienne à la plus récente. */
export function getLastPerformance(
  sessions: WorkoutHistory[],
  exerciseName: string,
): SessionPerformance | null {
  if (sessions.length === 0) return null;
  return toSessionPerformance(sessions[sessions.length - 1], exerciseName);
}

/** Plus gros volume. À égalité, la première des deux. */
export function getBestPerformance(
  sessions: WorkoutHistory[],
  exerciseName: string,
): SessionPerformance | null {
  return sessions
    .map((workout) => toSessionPerformance(workout, exerciseName))
    .reduce<SessionPerformance | null>(
      (best, current) => (best && best.volume >= current.volume ? best : current),
      null,
    );
}

/** Écart de volume, en %, entre la première et la dernière séance. */
export function getVolumeProgression(
  sessions: WorkoutHistory[],
  exerciseName: string,
): number | null {
  if (sessions.length < 2) return null;

  const firstVolume = getSessionVolume(sessions[0], exerciseName);
  const lastVolume = getSessionVolume(sessions[sessions.length - 1], exerciseName);
  if (firstVolume === 0) return null;

  return Math.round(((lastVolume - firstVolume) / firstVolume) * 100);
}

/** Volume des vingt dernières séances. Celles sans charge ne sont pas dessinées. */
export function getVolumeChart(
  sessions: WorkoutHistory[],
  exerciseName: string,
): VolumeChart {
  const loaded = sessions
    .map((workout) => ({
      date: moment(workout.date).locale("fr"),
      value: getSessionVolume(workout, exerciseName),
    }))
    .filter(({ value }) => value > 0)
    .slice(-MAX_CHART_POINTS);

  if (loaded.length === 0) return { points: [], startLabel: "", endLabel: "" };

  const start = loaded[0].date;
  const end = loaded[loaded.length - 1].date;
  const isSameYear = start.isSame(end, "year");
  const axisFormat = start.isSame(end, "month") ? "D MMM" : isSameYear ? "MMM" : "MMM YYYY";

  return {
    points: loaded.map(({ date, value }) => ({
      value,
      date: date.format(date.isSame(moment(), "year") ? "D MMM" : "D MMM YYYY"),
    })),
    startLabel: start.format(axisFormat),
    endLabel: end.format(axisFormat),
  };
}

/** « 2 560 kg ». L'espace fin des milliers est trop étroit dans la police de l'app. */
export function formatVolume(volume: number): string {
  return `${volume.toLocaleString("fr-FR").replace(/\s/g, "\u00A0")}\u00A0kg`;
}

/** « +19 % » ou « −5 % » */
export function formatProgression(percent: number): string {
  return `${percent < 0 ? "−" : "+"}${Math.abs(percent)}\u00A0%`;
}

/** « 10 × 72,5 kg », ou « 20 min · niveau 6 » pour le cardio. */
export function formatSet(set: PerformanceSet, isCardio: boolean): string {
  return isCardio
    ? formatExerciseGoal({ customSets: [set], rest: set.rest }, true)
    : `${set.reps} × ${formatKilos(set.weight)}`;
}
