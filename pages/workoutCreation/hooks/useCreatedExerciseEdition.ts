import { useDispatch } from "react-redux";
import { useExerciseForm } from "../../../components/ExerciseFormModal";
import { getValuesFromGoal } from "../../../components/ExerciseGoalSheet";
import { removeExercise, updateCustomSets } from "../../../reducers/workoutCreation";
import { WorkoutExerciseCreation } from "../../../reducers/workoutCreation/workoutCreation.types";

/** Modifie ou retire un exercice de la séance en création, depuis le choix ou le récapitulatif. */
export function useCreatedExerciseEdition() {
  const dispatch = useDispatch();
  const form = useExerciseForm();

  return {
    form,

    open({ exercise, exerciseName, muscleGroup, rest, customSets }: WorkoutExerciseCreation) {
      // La première série sert d'objectif, comme dans la liste.
      const goal = { rest, customSets: customSets.map(() => customSets[0]) };
      form.open(
        { _id: exercise, name: exerciseName, muscleGroupe: muscleGroup },
        getValuesFromGoal(goal, muscleGroup === "Cardio"),
      );
    },

    submit() {
      const updated = form.submit();
      if (!updated) return;
      dispatch(
        updateCustomSets({
          exerciseID: updated.exercise,
          newSets: updated.customSets,
          rest: updated.rest,
        }),
      );
      form.close();
    },

    remove(exerciseID: string) {
      dispatch(removeExercise(exerciseID));
    },
  };
}
