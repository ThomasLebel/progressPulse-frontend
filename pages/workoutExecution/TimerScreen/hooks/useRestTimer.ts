import { Action } from "@reduxjs/toolkit";
import { useSelector, useStore } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import {
  adjustTimer,
  createTimer,
  finishTimer,
  getExerciseTimer,
  initTimer,
  markSetSaved,
  pauseTimer,
  setRestTime,
  startTimer,
} from "../../../../reducers/timer";
import {
  cancelTimerNotifications,
  scheduleTimerNotification,
} from "../../../../utils/notifications";
import { CARDIO_LIMITS, REST_LIMITS } from "../timerScreen.service";

interface RestTimerParams {
  workoutID: string;
  exerciseID: string;
  isCardio: boolean;
  /** Durée de l'objectif, en secondes. */
  goalTime: number;
}

/** Minuteur de repos, ou chrono d'effort en cardio, avec sa notification de fin. */
export function useRestTimer({ workoutID, exerciseID, isCardio, goalTime }: RestTimerParams) {
  const store = useStore<RootState>();
  const stored = useSelector((state: RootState) => state.timer.value);
  const { step, max } = isCardio ? CARDIO_LIMITS : REST_LIMITS;

  // Le minuteur d'un autre exercice reste en mémoire jusqu'à `init`.
  const state = getExerciseTimer(stored, exerciseID) ?? createTimer(exerciseID, goalTime);

  /** Change le décompte et aligne la notification sur la nouvelle heure de fin. */
  function updateCountdown(action: Action) {
    store.dispatch(action);
    const { endsAt } = store.getState().timer.value;
    if (endsAt === null) cancelTimerNotifications();
    else scheduleTimerNotification(endsAt, isCardio, { exerciseID, workoutID });
  }

  return {
    state,
    step,
    isRunning: state.endsAt !== null,

    /** État à jour, même entre deux rendus. */
    getLatest: () => getExerciseTimer(store.getState().timer.value, exerciseID),

    init: () => updateCountdown(initTimer({ exerciseID, restTime: goalTime })),
    start: () => updateCountdown(startTimer({ now: Date.now() })),
    pause: () => updateCountdown(pauseTimer({ now: Date.now() })),
    adjust: (delta: number) => updateCountdown(adjustTimer({ delta, max, now: Date.now() })),
    finish: () => updateCountdown(finishTimer()),
    setRestTime: (seconds: number) => store.dispatch(setRestTime(seconds)),
    markSaved: (setNumber: number) => store.dispatch(markSetSaved(setNumber)),
  };
}
