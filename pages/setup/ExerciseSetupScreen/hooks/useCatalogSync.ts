import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { useSelector, useStore } from "react-redux";
import { finishSetup } from "../../../../reducers/exerciseCatalog";
import { RootState } from "../../../../reducers/store.types";
import { syncExerciseCatalog } from "../../../../services/exerciseCatalog";

/**
 * Synchronise le catalogue à l'ouverture de l'app et à la connexion, puis à chaque
 * retour au premier plan tant qu'il manque quelque chose.
 */
export function useCatalogSync() {
  const store = useStore<RootState>();
  const isConnected = useSelector((state: RootState) =>
    Boolean(state.user.value.token),
  );
  const isSetupDone = useSelector(
    (state: RootState) => state.exerciseCatalog.value.isSetupDone,
  );
  const [hasFailed, setHasFailed] = useState(false);
  const isUpToDate = useRef(false);

  async function sync() {
    setHasFailed(false);
    isUpToDate.current = await syncExerciseCatalog(store);
    if (isUpToDate.current) store.dispatch(finishSetup());
    setHasFailed(!isUpToDate.current);
  }

  useEffect(() => {
    if (!isConnected) return;
    sync();
    const subscription = AppState.addEventListener("change", (status) => {
      if (status === "active" && !isUpToDate.current) sync();
    });
    return () => subscription.remove();
  }, [isConnected]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /** L'app reste bloquée tant que la première préparation n'est pas finie. */
    isBlocking: isConnected && !isSetupDone,
    hasFailed,
    retry: sync,

    /** Ouvre l'app sans attendre : ce qui manque arrivera en arrière-plan. */
    skip() {
      store.dispatch(finishSetup());
      if (hasFailed) sync(); // sinon, la synchronisation en cours continue
    },
  };
}
