import { Directory, File, Paths } from "expo-file-system";

const FOLDER_NAME = "exercises";
/** Délai sans recevoir la moindre donnée, et non durée totale : un réseau lent doit aboutir. */
export const STALLED_AFTER_MS = 30_000;

// Le dossier `document` est permanent, contrairement au cache que le téléphone peut vider.
function getFolder(): Directory {
  return new Directory(Paths.document, FOLDER_NAME);
}

export function getExerciseFileUri(fileName: string): string {
  return new File(getFolder(), fileName).uri;
}

/** Noms des fichiers présents sur le téléphone. Crée le dossier s'il n'existe pas. */
export function listExerciseFiles(): string[] {
  const folder = getFolder();
  folder.create({ intermediates: true, idempotent: true });
  return folder.list().map((item) => item.name);
}

export function deleteExerciseFile(fileName: string) {
  const file = new File(getFolder(), fileName);
  if (file.exists) file.delete();
}

/**
 * Télécharge sous un nom temporaire puis renomme : une coupure ne laisse
 * jamais un GIF incomplet sous son nom définitif.
 */
export async function downloadExerciseFile(
  url: string,
  fileName: string,
  onProgress: () => void,
) {
  const temporaryFile = new File(getFolder(), `${fileName}.tmp`);
  const controller = new AbortController();
  const abort = () => controller.abort();
  let timeout = setTimeout(abort, STALLED_AFTER_MS);

  try {
    await File.downloadFileAsync(url, temporaryFile, {
      idempotent: true,
      signal: controller.signal,
      onProgress() {
        clearTimeout(timeout);
        timeout = setTimeout(abort, STALLED_AFTER_MS);
        onProgress();
      },
    });
    if (!temporaryFile.size) throw new Error("Fichier téléchargé vide");
    deleteExerciseFile(fileName);
    temporaryFile.rename(fileName);
  } catch (error) {
    deleteExerciseFile(`${fileName}.tmp`);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
