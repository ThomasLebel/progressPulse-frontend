import {
  AddExerciseFilePayload,
  ExerciseFile,
} from "../../reducers/exerciseCatalog/exerciseCatalog.types";
import { Exercise } from "../../shared/types";

export type ExerciseWithImage = Exercise & { imageUrl: string };
type ExerciseFiles = Record<string, ExerciseFile>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

function toWeightStep(value: unknown): number | undefined {
  return typeof value === "number" && value > 0 ? value : undefined;
}

function toExercise(item: unknown): Exercise | null {
  if (!isRecord(item)) return null;
  const { _id, name, muscleGroupe } = item;
  if (
    typeof _id !== "string" ||
    typeof name !== "string" ||
    typeof muscleGroupe !== "string"
  ) {
    return null;
  }
  return {
    _id,
    name,
    muscleGroupe,
    description: toOptionalString(item.description),
    image: toOptionalString(item.image),
    imageUrl: toOptionalString(item.imageUrl),
    movement: toOptionalString(item.movement),
    weightStep: toWeightStep(item.weightStep),
  };
}

/** Retourne les exercices de la réponse, ou `null` si elle ne doit pas remplacer le catalogue. */
export function parseCatalogResponse(response: unknown): Exercise[] | null {
  if (!isRecord(response) || response.result !== true) return null;
  if (!Array.isArray(response.data)) return null;

  const exercises = response.data
    .map(toExercise)
    .filter((exercise) => exercise !== null);
  return exercises.length > 0 ? exercises : null;
}

function hasImage(exercise: Exercise): exercise is ExerciseWithImage {
  return exercise.imageUrl !== undefined;
}

/** Exercices dont le GIF n'a jamais été téléchargé, ou a été remplacé depuis. */
export function findExercisesToDownload(
  exercises: Exercise[],
  files: ExerciseFiles,
): ExerciseWithImage[] {
  return exercises
    .filter(hasImage)
    .filter((exercise) => files[exercise._id]?.imageUrl !== exercise.imageUrl);
}

/** Avancement du téléchargement des GIF. */
export function getDownloadProgress(
  exercises: Exercise[],
  files: ExerciseFiles,
): { done: number; total: number } {
  const total = exercises.filter(hasImage).length;
  return {
    done: total - findExercisesToDownload(exercises, files).length,
    total,
  };
}

/**
 * Si aucun exercice n'a d'`imageUrl`, c'est le serveur qui ne connaît pas encore
 * (ou plus) ce champ : on ne jette pas pour autant tous les GIF du téléphone.
 */
export function hasAnyImage(exercises: Exercise[]): boolean {
  return exercises.some(hasImage);
}

/**
 * GIF déjà sur le téléphone mais inconnus de Redux, par exemple si son état a été perdu.
 * Un fichier qui porte son nom définitif est forcément complet : inutile de le retélécharger.
 */
export function findRecoverableFiles(
  exercises: Exercise[],
  files: ExerciseFiles,
  namesOnDisk: string[],
): AddExerciseFilePayload[] {
  const onDisk = new Set(namesOnDisk);
  return findExercisesToDownload(exercises, files)
    .map((exercise) => ({
      exerciseID: exercise._id,
      imageUrl: exercise.imageUrl,
      fileName: buildFileName(exercise),
    }))
    .filter(({ fileName }) => onDisk.has(fileName));
}

/**
 * Exercices dont le fichier enregistré ne vaut plus rien : disparu du disque,
 * ou GIF retiré depuis le back-office.
 */
export function findObsoleteFiles(
  exercises: Exercise[],
  files: ExerciseFiles,
  namesOnDisk: string[],
): string[] {
  const isImageUrlSupported = hasAnyImage(exercises);
  const withoutImage = new Set(
    exercises.filter((exercise) => !hasImage(exercise)).map(({ _id }) => _id),
  );
  const onDisk = new Set(namesOnDisk);

  return Object.keys(files).filter(
    (exerciseID) =>
      !onDisk.has(files[exerciseID].fileName) ||
      (isImageUrlSupported && withoutImage.has(exerciseID)),
  );
}

function hashText(text: string): string {
  let hash = 5381;
  for (let i = 0; i < text.length; i++) {
    hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36);
}

/** Le nom dépend de l'URL : sinon expo-image garderait l'ancien GIF en cache. */
export function buildFileName(exercise: ExerciseWithImage): string {
  const extension = /\.webp$/i.test(exercise.imageUrl) ? "webp" : "gif";
  return `${exercise._id}-${hashText(exercise.imageUrl)}.${extension}`;
}
