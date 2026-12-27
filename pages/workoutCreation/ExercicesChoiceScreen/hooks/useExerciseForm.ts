import { useState } from "react";
import { WorkoutExerciseCreation } from "../../../../reducers/workoutCreation/workoutCreation.types";
import {
  buildCardioExercise,
  buildStrengthExercise,
  validateCardioFields,
  validateStrengthFields,
} from "../exercicesChoice.service";

export type ExerciseForm = ReturnType<typeof useExerciseForm>;

/** Saisie de la modale d'ajout : exercice choisi, charge, séries, reps et repos. */
export function useExerciseForm(muscleGroup: string) {
  const isCardio = muscleGroup === "Cardio";

  const [isOpen, setIsOpen] = useState(false);
  const [exerciseID, setExerciseID] = useState("");
  const [exerciseName, setExerciseName] = useState("");
  const [charge, setCharge] = useState("");
  const [nbSets, setNbSets] = useState("");
  const [nbReps, setNbReps] = useState("");
  const [restMinutes, setRestMinutes] = useState("1");
  const [restSeconds, setRestSeconds] = useState("00");
  const [emptyFields, setEmptyFields] = useState(false);

  return {
    isOpen,
    exerciseName,
    charge,
    setCharge,
    nbSets,
    setNbSets,
    nbReps,
    setNbReps,
    restMinutes,
    setRestMinutes,
    restSeconds,
    setRestSeconds,
    emptyFields,

    open(name: string, id: string) {
      setExerciseName(name);
      setExerciseID(id);
      setIsOpen(true);
    },

    /** Ferme la modale et vide la saisie. */
    close() {
      setCharge("");
      setExerciseID("");
      setExerciseName("");
      setNbReps("");
      setNbSets("");
      setRestMinutes("1");
      setRestSeconds("00");
      setEmptyFields(false);
      setIsOpen(false);
    },

    /** Retourne l'exercice saisi, ou `null` (et affiche l'erreur) s'il manque un champ. */
    submit(): WorkoutExerciseCreation | null {
      const isValid = isCardio
        ? validateCardioFields(charge, restMinutes, restSeconds)
        : validateStrengthFields(charge, nbReps, nbSets, restMinutes, restSeconds);
      setEmptyFields(!isValid);
      if (!isValid) return null;

      return isCardio
        ? buildCardioExercise(
            exerciseID, exerciseName, muscleGroup, charge, restMinutes, restSeconds,
          )
        : buildStrengthExercise(
            exerciseID, exerciseName, muscleGroup, charge, nbSets, nbReps, restMinutes, restSeconds,
          );
    },
  };
}
