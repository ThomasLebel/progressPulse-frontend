import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { WorkoutExerciseCreation } from "../../../../reducers/workoutCreation/workoutCreation.types";
import { RootState } from "../../../../reducers/store.types";
import { updateExercises } from "../../../../reducers/workouts";
import { addExerciseToWorkout } from "../exercicesChoice.api";

/** Ajout d'un exercice à une séance déjà enregistrée sur le serveur. */
export function useSaveToWorkout() {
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

    /** Retourne `true` si l'exercice a bien été ajouté. */
    async save(workoutID: string, exercise: WorkoutExerciseCreation) {
      if (isSavingRef.current) return false;
      isSavingRef.current = true;
      setHasFailed(false);
      setIsSaving(true);
      try {
        const exercisesToUpdate = await addExerciseToWorkout(
          workoutID,
          exercise,
          token as string,
        );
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
