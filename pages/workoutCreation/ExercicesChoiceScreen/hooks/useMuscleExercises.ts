import { useMemo, useState } from "react";
import { useSelector, useStore } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { syncExerciseCatalog } from "../../../../services/exerciseCatalog";
import { getExercisesByMuscle } from "../exercicesChoice.service";

/** Exercices du groupe musculaire, lus dans le catalogue du téléphone. */
export function useMuscleExercises(muscleGroup: string) {
  const store = useStore<RootState>();
  const catalog = useSelector(
    (state: RootState) => state.exerciseCatalog.value.exercises,
  );
  const [isLoading, setIsLoading] = useState(false);

  const exercises = useMemo(
    () => getExercisesByMuscle(catalog, muscleGroup),
    [catalog, muscleGroup],
  );

  return {
    exercises,
    isLoading,

    /** Redemande le catalogue, quand il n'a encore jamais pu être récupéré. */
    async reload() {
      setIsLoading(true);
      await syncExerciseCatalog(store);
      setIsLoading(false);
    },
  };
}
