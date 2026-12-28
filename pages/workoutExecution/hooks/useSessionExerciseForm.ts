import { useState } from "react";
import { useExerciseForm } from "../../../components/ExerciseFormModal";
import { getDefaultGoalValues } from "../../../components/ExerciseGoalSheet";
import { useProgramSave } from "../../../services/workoutProgram";
import { Exercise } from "../../../shared/types";
import { useLastPerformance } from "./useLastPerformance";

/** Popup d'objectif d'un exercice à ajouter à la séance, ou à mettre à la place d'un autre. */
export function useSessionExerciseForm() {
  const form = useExerciseForm();
  const programSave = useProgramSave();
  const lastPerformance = useLastPerformance();
  const [isPrefilled, setIsPrefilled] = useState(false);

  return {
    programSave,
    text: isPrefilled ? "Prérempli avec ta dernière performance." : undefined,

    form: {
      ...form,

      togglePermanent() {
        programSave.clearError();
        form.togglePermanent();
      },
    },

    open(exercise: Exercise) {
      const values = lastPerformance.getFormValues(exercise);
      setIsPrefilled(!!values);
      form.open(exercise, values ?? getDefaultGoalValues(exercise.muscleGroupe === "Cardio"));
    },

    /** Pendant l'envoi, la popup reste ouverte pour garder la saisie en cas d'échec. */
    dismiss() {
      if (programSave.isSaving) return;
      programSave.clearError();
      form.close();
    },
  };
}
