import { Platform } from "react-native";
import {
  addExerciseFiles,
  removeExerciseFiles,
  setExercises,
} from "../../reducers/exerciseCatalog";
import { RootState } from "../../reducers/store.types";
import { fetchExerciseCatalog } from "./exerciseCatalog.api";
import {
  deleteExerciseFile,
  downloadExerciseFile,
  listExerciseFiles,
  STALLED_AFTER_MS,
} from "./exerciseCatalog.files";
import {
  buildFileName,
  ExerciseWithImage,
  findExercisesToDownload,
  findObsoleteFiles,
  findRecoverableFiles,
  hasAnyImage,
} from "./exerciseCatalog.service";

const MAX_PARALLEL_DOWNLOADS = 4;

type CatalogAction = ReturnType<
  | typeof setExercises
  | typeof addExerciseFiles
  | typeof removeExerciseFiles
>;

export interface CatalogStore {
  getState: () => Pick<RootState, "exerciseCatalog">;
  dispatch: (action: CatalogAction) => unknown;
}

let currentSync: Promise<boolean> | null = null;

/**
 * Met à jour le catalogue et télécharge les GIF manquants.
 * Un appel pendant une synchronisation rejoint celle en cours.
 * Ne rejette jamais : retourne `true` si tout est à jour, `false` s'il reste quelque chose à faire.
 */
export function syncExerciseCatalog(store: CatalogStore): Promise<boolean> {
  if (!currentSync) {
    currentSync = runSync(store)
      .catch(() => false)
      .finally(() => {
        currentSync = null;
      });
  }
  return currentSync;
}

async function runSync(store: CatalogStore): Promise<boolean> {
  const exercises = await fetchExerciseCatalog();
  store.dispatch(setExercises(exercises));

  // Sur le web, les images sont affichées directement depuis leur URL.
  if (Platform.OS === "web") return true;

  cleanFiles(store);
  const { files } = store.getState().exerciseCatalog.value;
  return downloadAll(findExercisesToDownload(exercises, files), store);
}

/**
 * Aligne Redux et le disque. Un ancien GIF est donc supprimé à la synchronisation
 * qui suit son remplacement, une fois le nouveau bien enregistré.
 */
function cleanFiles(store: CatalogStore) {
  const namesOnDisk = listExerciseFiles();
  const { exercises, files } = store.getState().exerciseCatalog.value;

  const recovered = findRecoverableFiles(exercises, files, namesOnDisk);
  if (recovered.length > 0) store.dispatch(addExerciseFiles(recovered));

  const obsoleteIDs = findObsoleteFiles(
    exercises,
    store.getState().exerciseCatalog.value.files,
    namesOnDisk,
  );
  if (obsoleteIDs.length > 0) store.dispatch(removeExerciseFiles(obsoleteIDs));

  if (!hasAnyImage(exercises)) return;

  const usedNames = new Set(
    Object.values(store.getState().exerciseCatalog.value.files).map(
      ({ fileName }) => fileName,
    ),
  );
  namesOnDisk
    .filter((name) => !usedNames.has(name))
    .forEach(deleteExerciseFile);
}

async function downloadAll(
  exercises: ExerciseWithImage[],
  store: CatalogStore,
): Promise<boolean> {
  const queue = [...exercises];
  let lastActivityAt = Date.now();
  let hasFailure = false;

  async function downloadNext(): Promise<void> {
    // Plus rien ne passe, sur aucun fichier : on abandonne au lieu d'attendre chacun d'eux.
    if (Date.now() - lastActivityAt >= STALLED_AFTER_MS) return;
    const exercise = queue.shift();
    if (!exercise) return;

    const { _id: exerciseID, imageUrl } = exercise;
    const fileName = buildFileName(exercise);
    try {
      await downloadExerciseFile(imageUrl, fileName, () => {
        lastActivityAt = Date.now();
      });
      // Enregistré tout de suite : après une coupure, on reprend où on s'est arrêté.
      store.dispatch(addExerciseFiles([{ exerciseID, imageUrl, fileName }]));
    } catch {
      hasFailure = true;
    }
    return downloadNext();
  }

  await Promise.all(
    Array.from({ length: MAX_PARALLEL_DOWNLOADS }, downloadNext),
  );
  return !hasFailure && queue.length === 0;
}
