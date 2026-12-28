import { useState } from "react";
import { WorkoutExerciseCreation } from "../../reducers/workoutCreation/workoutCreation.types";
import { CustomSet, Exercise } from "../../shared/types";
import {
  areFormValuesValid,
  buildExercise,
  DEFAULT_FORM_VALUES,
  ExerciseFormField,
  ExerciseFormValues,
} from "./exerciseForm.service";

export type ExerciseForm = ReturnType<typeof useExerciseForm>;

/** Saisie de la modale : exercice choisi, charge, séries, reps, repos et case « programme ». */
export function useExerciseForm() {
  // Conservé à la fermeture : le titre reste affiché pendant le fondu.
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState(DEFAULT_FORM_VALUES);
  const [hasInvalidFields, setHasInvalidFields] = useState(false);
  const [isPermanent, setIsPermanent] = useState(false);

  return {
    exercise,
    isOpen,
    isCardio: exercise?.muscleGroupe === "Cardio",
    values,
    hasInvalidFields,
    isPermanent,

    open(
      selected: Exercise,
      initialValues: ExerciseFormValues = DEFAULT_FORM_VALUES,
    ) {
      setExercise(selected);
      setValues(initialValues);
      setHasInvalidFields(false);
      setIsPermanent(false);
      setIsOpen(true);
    },

    close() {
      setIsOpen(false);
    },

    change(field: ExerciseFormField, value: string) {
      setValues((previous) => ({ ...previous, [field]: value }));
    },

    /** Objectif propre à chaque série, ou `undefined` pour le même partout. */
    changeVariedSets(variedSets: CustomSet[] | undefined) {
      setValues((previous) => ({ ...previous, variedSets }));
    },

    togglePermanent() {
      setIsPermanent((previous) => !previous);
    },

    /** Retourne l'exercice saisi, ou `null` (et affiche l'erreur) si un champ est invalide. */
    submit(): WorkoutExerciseCreation | null {
      if (!exercise) return null;
      const isValid = areFormValuesValid(
        values,
        exercise.muscleGroupe === "Cardio",
      );
      setHasInvalidFields(!isValid);
      return isValid ? buildExercise(exercise, values) : null;
    },
  };
}
