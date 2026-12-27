import { Exercise } from "../../shared/types";
import { fetchJson } from "../../utils/fetchJson";
import { parseCatalogResponse } from "./exerciseCatalog.service";

const CATALOG_TIMEOUT_MS = 20_000;

/** Récupère tous les exercices. Échoue si la réponse est invalide ou vide. */
export async function fetchExerciseCatalog(): Promise<Exercise[]> {
  const response = await fetchJson<unknown>(
    `${process.env.EXPO_PUBLIC_SERVER_IP}/exercises`,
    CATALOG_TIMEOUT_MS,
  );
  const exercises = parseCatalogResponse(response);
  if (!exercises) throw new Error("Catalogue d'exercices invalide");
  return exercises;
}
