import moment from "moment";
import "moment/locale/fr";
import { formatExerciseGoal } from "../../../components/ExerciseRow";
import { PerformanceSet, WorkoutHistory } from "../../../shared/types";

moment.locale("fr");

/**
 * Filtre les entrées de l'historique par nom de séance.
 * Retourne toutes les entrées si workoutName vaut "Toutes les séances".
 */
export function filterWorkouts(history: WorkoutHistory[], workoutName: string): WorkoutHistory[] {
  if (workoutName === "Toutes les séances") {
    return history;
  }
  return history.filter((element) => element.workoutName === workoutName);
}

/**
 * Trie les entrées de séance par date, de la plus récente à la plus ancienne.
 */
export function sortWorkoutsByDate(workouts: WorkoutHistory[]): WorkoutHistory[] {
  return [...workouts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Formate une date en chaîne lisible via moment ("D MMMM YYYY").
 */
export function formatDate(dateStr: string): string {
  return moment(dateStr).format("D MMMM YYYY");
}

/** « 20 min · niveau 6 », comme dans l'objectif de l'exercice. */
export function formatCardioSet(set: PerformanceSet): string {
  return formatExerciseGoal({ customSets: [set], rest: set.rest }, true);
}

/**
 * Exercices d'une séance passée. Un exercice supprimé de la base arrive sans nom ni groupe
 * musculaire (identifiant seul ou null) : il est seulement compté.
 */
export function splitPerformances(workout: WorkoutHistory) {
  const all = workout.performances ?? [];
  const performances = all.flatMap(({ exercise, sets }) =>
    exercise && typeof exercise !== "string"
      ? [{ name: exercise.name, isCardio: exercise.muscleGroupe === "Cardio", sets: sets ?? [] }]
      : [],
  );
  return { performances, hiddenCount: all.length - performances.length };
}
