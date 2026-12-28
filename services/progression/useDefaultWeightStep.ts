import { useSelector } from "react-redux";
import { RootState } from "../../reducers/store.types";
import { Exercise } from "../../shared/types";
import { DEFAULT_WEIGHT_STEP } from "./progression.service";

/** Pas de charge de l'exercice. Le catalogue, mis à jour à chaque ouverture, passe en premier. */
export function useDefaultWeightStep(exercise: Exercise | null | undefined): number {
  const inCatalog = useSelector((state: RootState) =>
    state.exerciseCatalog.value.exercises.find(({ _id }) => _id === exercise?._id),
  );
  return inCatalog?.weightStep ?? exercise?.weightStep ?? DEFAULT_WEIGHT_STEP;
}
