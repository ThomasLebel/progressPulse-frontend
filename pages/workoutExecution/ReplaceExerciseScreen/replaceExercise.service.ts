import { SessionExercise } from "../../../reducers/currentWorkout/currentWorkout.types";
import { Exercise, Workout } from "../../../shared/types";

export interface ReplacementSection {
  title: string;
  data: Exercise[];
}

/** Minuscules sans accents, pour que « developpe » trouve « Développé ». */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Exercices proposés à la place de `replaced` : les similaires, puis tous les autres. */
export function buildReplacementSections(
  catalog: Exercise[],
  replaced: Exercise,
  query: string,
  muscleGroup: string | null,
): ReplacementSection[] {
  // L'exercice stocké dans la séance peut dater d'avant les groupes : le catalogue est à jour.
  const movement =
    catalog.find((e) => e._id === replaced._id)?.movement ?? replaced.movement;
  const search = normalize(query);

  const matches = catalog
    .filter(
      (exercise) =>
        exercise._id !== replaced._id &&
        (!muscleGroup || exercise.muscleGroupe === muscleGroup) &&
        normalize(exercise.name).includes(search),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  const isSimilar = (exercise: Exercise) =>
    !!movement && exercise.movement === movement;

  return [
    { title: "Exercices similaires", data: matches.filter(isSimilar) },
    { title: "Tous les exercices", data: matches.filter((e) => !isSimilar(e)) },
  ].filter((section) => section.data.length > 0);
}

/**
 * Exercice du programme à remplacer si la case est cochée. `undefined` quand c'est impossible :
 * exercice ajouté pour la séance, ou remplaçant déjà présent dans le programme.
 */
export function getReplaceableProgramID(
  program: Workout | undefined,
  replaced: SessionExercise | undefined,
  replacementID: string | undefined,
): string | undefined {
  const isInProgram = (id: string | undefined) =>
    !!program?.exercises.some((e) => e.exercise._id === id);
  return isInProgram(replaced?.programExerciseID) && !isInProgram(replacementID)
    ? replaced?.programExerciseID
    : undefined;
}
