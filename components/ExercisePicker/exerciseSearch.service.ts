import { Exercise } from "../../shared/types";

/** Minuscules sans accents, pour que « developpe » trouve « Développé ». */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Exercices du muscle dont le nom contient la recherche, triés par nom. */
export function searchExercises(
  catalog: Exercise[],
  query: string,
  muscleGroup: string | null,
): Exercise[] {
  const search = normalize(query);
  return catalog
    .filter(
      (exercise) =>
        (!muscleGroup || exercise.muscleGroupe === muscleGroup) &&
        normalize(exercise.name).includes(search),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
}
