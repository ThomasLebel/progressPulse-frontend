import { useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { getDownloadProgress } from "../../../../services/exerciseCatalog";

/** Avancement affiché pendant la préparation. */
export function useSetupProgress() {
  const { exercises, files } = useSelector(
    (state: RootState) => state.exerciseCatalog.value,
  );
  const { done, total } = getDownloadProgress(exercises, files);

  return {
    done,
    total,
    ratio: total > 0 ? done / total : 0,
  };
}
