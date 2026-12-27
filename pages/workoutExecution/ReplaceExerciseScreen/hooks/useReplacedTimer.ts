import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { resetTimer } from "../../../../reducers/timer";
import { cancelTimerNotifications } from "../../../../utils/notifications";

/** Minuteur de repos de l'exercice remplacé, s'il tourne encore. */
export function useReplacedTimer(exerciseID: string) {
  const dispatch = useDispatch();
  const timerExerciseID = useSelector(
    (state: RootState) => state.timer.value.exerciseID,
  );

  return {
    stop() {
      if (timerExerciseID !== exerciseID) return;
      dispatch(resetTimer());
      cancelTimerNotifications();
    },
  };
}
