import moment from "moment";
import "moment/locale/fr";
import { WorkoutHistory } from "../../../shared/types";

export interface BarChartItem {
  label: string;
  value: number;
}

export interface FrequentExercise {
  name: string;
  muscleGroupe: string;
  count: number;
}

export interface FrequentWorkout {
  name: string;
  /** Nombre d'exercices de la séance la plus récente. */
  exerciseCount: number;
  count: number;
}

export function filterHistoryByPeriod(
  history: WorkoutHistory[],
  period: string,
): WorkoutHistory[] {
  if (period === "all") return history;
  let cutoff: moment.Moment;
  if (period === "month") cutoff = moment().startOf("month");
  else if (period === "3months")
    cutoff = moment().subtract(3, "months").startOf("day");
  else cutoff = moment().subtract(6, "months").startOf("day");
  return history.filter((w) => moment(w.date).isSameOrAfter(cutoff));
}

export function getChartTitle(period: string): string {
  if (period === "month") return "Séances par semaine";
  if (period === "all") return "Séances par année";
  return "Séances par mois";
}

export function getTotalWorkouts(history: WorkoutHistory[]): number {
  return history.length;
}

export function getBarChartData(
  history: WorkoutHistory[],
  period: string,
): BarChartItem[] {
  if (period === "month") {
    const weeks: Record<string, number> = { S1: 0, S2: 0, S3: 0, S4: 0 };
    history.forEach((workout) => {
      const d = moment(workout.date);
      if (!d.isSame(moment(), "month")) return;
      const day = d.date();
      if (day <= 7) weeks.S1++;
      else if (day <= 14) weeks.S2++;
      else if (day <= 21) weeks.S3++;
      else weeks.S4++;
    });
    return Object.entries(weeks).map(([label, value]) => ({ label, value }));
  }

  if (period === "3months" || period === "6months") {
    const monthCount = period === "3months" ? 3 : 6;
    const buckets: Record<string, { label: string; count: number }> = {};
    for (let i = monthCount - 1; i >= 0; i--) {
      const m = moment().subtract(i, "months");
      buckets[m.format("YYYY-MM")] = {
        label: m.locale("fr").format("MMM"),
        count: 0,
      };
    }
    history.forEach((workout) => {
      const key = moment(workout.date).format("YYYY-MM");
      if (key in buckets) buckets[key].count++;
    });
    return Object.values(buckets).map(({ label, count }) => ({
      label,
      value: count,
    }));
  }

  // 'all' : par année
  if (history.length === 0) {
    return [{ label: String(moment().year()), value: 0 }];
  }
  const earliest = moment.min(history.map((w) => moment(w.date)));
  const startYear = earliest.year();
  const endYear = moment().year();
  const years: Record<number, number> = {};
  for (let y = startYear; y <= endYear; y++) years[y] = 0;
  history.forEach((workout) => {
    const y = moment(workout.date).year();
    if (y in years) years[y]++;
  });
  return Object.entries(years).map(([label, value]) => ({
    label,
    value: value as number,
  }));
}

export function getAverageWorkoutsPerWeek(history: WorkoutHistory[]): number {
  if (history.length === 0) return 0;

  const monthCounts: Record<string, number> = {};
  history.forEach((w) => {
    const key = moment(w.date).format("YYYY-MM");
    monthCounts[key] = (monthCounts[key] || 0) + 1;
  });

  const months = Object.values(monthCounts);
  const avgPerWeek =
    months.reduce((sum, count) => sum + count / 4, 0) / months.length;
  return Math.round(avgPerWeek);
}

export function getMostFrequentWorkouts(
  history: WorkoutHistory[],
): FrequentWorkout[] {
  const countMap: Record<string, { count: number; latest: WorkoutHistory }> = {};

  history.forEach((workout) => {
    const name = workout.workoutName;
    if (!name) return;
    const entry = countMap[name];
    if (!entry) {
      countMap[name] = { count: 1, latest: workout };
      return;
    }
    entry.count++;
    if (moment(workout.date).isAfter(entry.latest.date)) entry.latest = workout;
  });

  return Object.entries(countMap)
    .map(([name, { count, latest }]) => ({
      name,
      exerciseCount: latest.performances?.length ?? 0,
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

/** « 5 exercices », ou rien si la séance n'en a gardé aucun. */
export function formatExerciseCount(count: number): string {
  if (count === 0) return "";
  return `${count} exercice${count > 1 ? "s" : ""}`;
}

export function getMostFrequentExercises(
  history: WorkoutHistory[],
): FrequentExercise[] {
  const countMap: Record<string, { muscleGroupe: string; count: number }> = {};

  history.forEach((workout) => {
    workout.performances?.forEach((perf) => {
      const exercise = perf.exercise;
      if (typeof exercise === "string" || !exercise?.name) return;
      if (!countMap[exercise.name]) {
        countMap[exercise.name] = {
          muscleGroupe: exercise.muscleGroupe ?? "",
          count: 0,
        };
      }
      countMap[exercise.name].count++;
    });
  });

  return Object.entries(countMap)
    .map(([name, { muscleGroupe, count }]) => ({ name, muscleGroupe, count }))
    .sort((a, b) => b.count - a.count);
}
