import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { updateWorkoutSets } from "../../../../reducers/workouts";
import { apiUpdateWorkoutSets, UpdateExerciseSetsPayload } from "../startWorkout.api";

/** Enregistre l'objectif d'un exercice du programme, sur le serveur puis dans l'app. */
export function useGoalSave() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.user.value.token);
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  return {
    isSaving,
    hasFailed,
    clearError: () => setHasFailed(false),

    /** Retourne `true` si l'objectif est enregistré. */
    async save(payload: UpdateExerciseSetsPayload): Promise<boolean> {
      setHasFailed(false);
      setIsSaving(true);
      try {
        const data = await apiUpdateWorkoutSets(payload, token as string);
        if (!data.result) throw new Error("Objectif non modifié");
        dispatch(updateWorkoutSets(payload));
        return true;
      } catch {
        setHasFailed(true);
        return false;
      } finally {
        setIsSaving(false);
      }
    },
  };
}
