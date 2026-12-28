import { useExerciseForm } from "../../../../components/ExerciseFormModal";
import { getValuesFromGoal } from "../../../../components/ExerciseGoalSheet";
import { WorkoutExercise } from "../../../../shared/types";
import { useGoalSave } from "./useGoalSave";

/** Popup d'objectif d'un exercice du programme, avant de commencer la séance. */
export function useGoalEdition(workoutID: string) {
  const form = useExerciseForm();
  const { isSaving, hasFailed, clearError, save } = useGoalSave();

  return {
    form,
    isSaving,
    hasFailed,

    open(exercise: WorkoutExercise) {
      const isCardio = exercise.exercise.muscleGroupe === "Cardio";
      clearError();
      form.open(exercise.exercise, getValuesFromGoal(exercise, isCardio));
    },

    async submit() {
      const goal = form.submit();
      if (!goal) return;
      const isSaved = await save({
        workoutID,
        exerciseID: goal.exercise,
        customSets: goal.customSets,
        rest: goal.rest,
        weightStep: goal.weightStep,
      });
      if (isSaved) form.close();
    },
  };
}
