import { useDispatch, useSelector } from "react-redux";

import { RootState } from "../../../../reducers/store.types";
import { setWeightStep } from "../../../../reducers/user";

const DEFAULT_WEIGHT_STEP = 1.25;
const DEFAULT_CARDIO_STEP = 0.5;

/** Pas des boutons − et + de la charge, gardé d'une série et d'une séance à l'autre. */
export function useWeightStep(isCardio: boolean) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.value);

  return {
    value: isCardio
      ? (user.cardioStep ?? DEFAULT_CARDIO_STEP)
      : (user.weightStep ?? DEFAULT_WEIGHT_STEP),

    change(step: number) {
      dispatch(setWeightStep({ isCardio, step }));
    },
  };
}
