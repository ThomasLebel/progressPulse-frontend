import { useMemo, useState } from "react";
import { useSelector, useStore } from "react-redux";
import { RootState } from "../../reducers/store.types";
import { syncExerciseCatalog } from "../../services/exerciseCatalog";
import { searchExercises } from "./exerciseSearch.service";

export type ExerciseSearch = ReturnType<typeof useExerciseSearch>;

/** Recherche et filtre par muscle dans le catalogue du téléphone. */
export function useExerciseSearch() {
  const store = useStore<RootState>();
  const catalog = useSelector(
    (state: RootState) => state.exerciseCatalog.value.exercises,
  );
  const [query, setQuery] = useState("");
  const [muscleGroup, setMuscleGroup] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const results = useMemo(
    () => searchExercises(catalog, query, muscleGroup),
    [catalog, query, muscleGroup],
  );

  return {
    catalog,
    query,
    setQuery,
    muscleGroup,
    setMuscleGroup,
    results,
    isLoading,

    /** Redemande le catalogue, quand il n'a encore jamais pu être récupéré. */
    async reload() {
      setIsLoading(true);
      await syncExerciseCatalog(store);
      setIsLoading(false);
    },
  };
}
