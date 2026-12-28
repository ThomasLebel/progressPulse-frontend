import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useExerciseForm } from "../../../../components/ExerciseFormModal";
import { getValuesFromGoal } from "../../../../components/ExerciseGoalSheet";
import { RootState } from "../../../../reducers/store.types";
import { updateWorkoutSets } from "../../../../reducers/workouts";
import { WorkoutExercise } from "../../../../shared/types";
import { apiUpdateWorkoutSets } from "../startWorkout.api";

/** Popup d'objectif d'un exercice du programme, avant de commencer la séance. */
export function useGoalEdition(workoutID: string) {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.user.value.token);
  const form = useExerciseForm();
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  return {
    form,
    isSaving,
    hasFailed,

    open(exercise: WorkoutExercise) {
      const isCardio = exercise.exercise.muscleGroupe === "Cardio";
      setHasFailed(false);
      form.open(exercise.exercise, getValuesFromGoal(exercise, isCardio));
    },

    async submit() {
      const goal = form.submit();
      if (!goal) return;
      const payload = {
        workoutID,
        exerciseID: goal.exercise,
        customSets: goal.customSets,
        rest: goal.rest,
      };
      setHasFailed(false);
      setIsSaving(true);
      try {
        const data = await apiUpdateWorkoutSets(payload, token as string);
        if (!data.result) throw new Error("Objectif non modifié");
        dispatch(updateWorkoutSets(payload));
        form.close();
      } catch {
        setHasFailed(true);
      } finally {
        setIsSaving(false);
      }
    },
  };
}
