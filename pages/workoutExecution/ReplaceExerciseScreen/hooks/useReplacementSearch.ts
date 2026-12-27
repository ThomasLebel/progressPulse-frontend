import { useMemo, useState } from "react";
import { useSelector, useStore } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { syncExerciseCatalog } from "../../../../services/exerciseCatalog";
import { Exercise } from "../../../../shared/types";
import { buildReplacementSections } from "../replaceExercise.service";

/** Recherche et filtre par muscle dans le catalogue du téléphone. */
export function useReplacementSearch(replaced: Exercise) {
  const store = useStore<RootState>();
  const catalog = useSelector(
    (state: RootState) => state.exerciseCatalog.value.exercises,
  );
  const [query, setQuery] = useState("");
  const [muscleGroup, setMuscleGroup] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const sections = useMemo(
    () => buildReplacementSections(catalog, replaced, query, muscleGroup),
    [catalog, replaced, query, muscleGroup],
  );

  return {
    query,
    setQuery,
    muscleGroup,
    setMuscleGroup,
    sections,
    isCatalogEmpty: catalog.length === 0,
    isLoading,

    /** Redemande le catalogue, quand il n'a encore jamais pu être récupéré. */
    async reload() {
      setIsLoading(true);
      await syncExerciseCatalog(store);
      setIsLoading(false);
    },
  };
}
