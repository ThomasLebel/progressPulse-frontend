import { useDispatch, useSelector } from "react-redux";

import { setSessionWeightStep } from "../../../../reducers/currentWorkout";
import { RootState } from "../../../../reducers/store.types";
import { setCardioStep } from "../../../../reducers/user";
import { useDefaultWeightStep } from "../../../../services/progression";
import { WorkoutExercise } from "../../../../shared/types";
import { getSteps } from "../stepWheel.service";

const DEFAULT_CARDIO_STEP = 0.5;

/**
 * Pas des boutons − et +. Pour une charge : celui de l'exercice, ou celui choisi sur la molette
 * jusqu'à la fin de la séance. En cardio : le même pour tous les exercices.
 */
export function useWeightStep(
  { exercise, weightStep }: WorkoutExercise,
  isCardio: boolean,
) {
  const dispatch = useDispatch();
  const cardioStep = useSelector((state: RootState) => state.user.value.cardioStep);
  const sessionStep = useSelector(
    (state: RootState) => state.currentWorkout.value.weightSteps?.[exercise._id],
  );
  const catalogStep = useDefaultWeightStep(exercise);

  const defaultStep = isCardio ? DEFAULT_CARDIO_STEP : (weightStep ?? catalogStep);
  const value = (isCardio ? cardioStep : sessionStep) ?? defaultStep;

  return {
    value,
    choices: getSteps(defaultStep, value),

    change(step: number) {
      if (isCardio) dispatch(setCardioStep(step));
      else dispatch(setSessionWeightStep({ exerciseID: exercise._id, step }));
    },
  };
}
