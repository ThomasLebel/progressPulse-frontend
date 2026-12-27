import { Exercise } from "../../shared/types";

export interface ExerciseFile {
  imageUrl: string; // URL d'origine, comparée à celle du catalogue
  fileName: string; // nom seul : sur iOS, le chemin absolu change après une mise à jour
}

export interface ExerciseCatalogState {
  exercises: Exercise[];
  files: Record<string, ExerciseFile>; // clé : _id de l'exercice
  isSetupDone: boolean;
}

export interface AddExerciseFilePayload extends ExerciseFile {
  exerciseID: string;
}
