import { useSelector } from "react-redux";
import {
  getLastSets,
  getValuesFromSets,
} from "../../../../components/ExerciseFormModal";
import { RootState } from "../../../../reducers/store.types";
import { Exercise } from "../../../../shared/types";

/** Dernière performance enregistrée, pour préremplir la saisie. */
export function useLastPerformance() {
  const history = useSelector((state: RootState) => state.workoutsHistory.value);

  return {
    /** `undefined` si l'exercice n'a jamais été fait. */
    getFormValues({ _id, muscleGroupe }: Exercise) {
      const sets = getLastSets(history, _id);
      return sets && getValuesFromSets(sets, muscleGroupe === "Cardio");
    },
  };
}
