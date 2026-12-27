import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../reducers/store.types";
import { updateExercises } from "../../reducers/workouts";
import { WorkoutExercise } from "../../shared/types";

/** Modification d'un programme déjà enregistré sur le serveur. */
export function useProgramSave() {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.user.value.token);
  const [isSaving, setIsSaving] = useState(false);
  const isSavingRef = useRef(false); // à jour tout de suite, contrairement au state : pas de double envoi
  const [hasFailed, setHasFailed] = useState(false);

  return {
    isSaving,
    hasFailed,

    clearError() {
      setHasFailed(false);
    },

    /** Lance `request`, puis met à jour le programme. Retourne `true` si tout a réussi. */
    async save(
      workoutID: string,
      request: (token: string) => Promise<WorkoutExercise[]>,
    ) {
      if (isSavingRef.current) return false;
      isSavingRef.current = true;
      setHasFailed(false);
      setIsSaving(true);
      try {
        const exercisesToUpdate = await request(token as string);
        dispatch(updateExercises({ workoutID, exercisesToUpdate }));
        return true;
      } catch {
        setHasFailed(true);
        return false;
      } finally {
        isSavingRef.current = false;
        setIsSaving(false);
      }
    },
  };
}
