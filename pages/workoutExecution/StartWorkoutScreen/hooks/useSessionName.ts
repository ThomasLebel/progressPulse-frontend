import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { updateWorkoutImage, updateWorkoutName } from "../../../../reducers/workouts";
import { updateNameWorkoutHistory } from "../../../../reducers/workoutsHistory";
import { Workout } from "../../../../shared/types";
import { apiUpdateWorkoutName } from "../startWorkout.api";

/** Popup « Modifie ta séance » : nom et logo. */
export function useSessionName(workoutID: string, workout: Workout | undefined) {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.user.value.token);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [nameError, setNameError] = useState<string>();
  const [saveError, setSaveError] = useState<string>();
  const [isSaving, setIsSaving] = useState(false);

  return {
    isOpen,
    name,
    logo,
    setLogo,
    nameError,
    saveError,
    isSaving,

    open() {
      setName(workout?.name ?? "");
      setLogo(workout?.image || "dumbbell");
      setNameError(undefined);
      setSaveError(undefined);
      setIsOpen(true);
    },

    close() {
      setIsOpen(false);
    },

    changeName(value: string) {
      setName(value);
      setNameError(undefined);
    },

    async submit() {
      setSaveError(undefined);
      if (!name) {
        setNameError("Donne un nom à ta séance.");
        return;
      }
      setIsSaving(true);
      try {
        const data = await apiUpdateWorkoutName(workoutID, name, logo, token as string);
        if (data.result) {
          dispatch(updateWorkoutName({ workoutID, newName: name }));
          dispatch(updateWorkoutImage({ workoutID, newImage: logo }));
          dispatch(updateNameWorkoutHistory({ workoutID, newName: name }));
          setIsOpen(false);
        } else {
          setSaveError("Change le nom ou le logo de la séance pour l’enregistrer.");
        }
      } catch {
        setSaveError("La séance n’a pas pu être modifiée. Vérifie ta connexion puis réessaie.");
      } finally {
        setIsSaving(false);
      }
    },
  };
}
