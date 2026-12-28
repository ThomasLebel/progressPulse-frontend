import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addWorkoutInformation, resetCurrentWorkout } from "../currentWorkout";
import {
  AdjustTimerPayload,
  InitTimerPayload,
  TimerNowPayload,
  TimerState,
} from "./timer.types";

/** Il reste toujours une seconde : le décompte se termine de lui-même. */
const MIN_REMAINING = 1000;

export function createTimer(exerciseID: string | null, restTime: number): TimerState {
  return {
    exerciseID,
    restTime,
    totalTime: restTime,
    endsAt: null,
    pausedRemaining: null,
    savedSet: null,
  };
}

/**
 * Minuteur de l'exercice, ou `null` s'il appartient à un autre ou s'il a été sauvegardé
 * par une version de l'app qui n'avait pas ces champs.
 */
export function getExerciseTimer(timer: TimerState, exerciseID: string): TimerState | null {
  const isReadable = typeof timer.restTime === "number";
  return isReadable && timer.exerciseID === exerciseID ? timer : null;
}

const initialState: { value: TimerState } = {
  value: createTimer(null, 0),
};

const reset = (state: { value: TimerState }) => {
  state.value = createTimer(null, 0);
};

export const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    initTimer: (state, { payload }: PayloadAction<InitTimerPayload>) => {
      state.value = createTimer(payload.exerciseID, payload.restTime);
    },

    /** Démarre, ou reprend après une pause. */
    startTimer: ({ value }, { payload }: PayloadAction<TimerNowPayload>) => {
      if (value.endsAt !== null) return;
      if (!value.pausedRemaining) value.totalTime = value.restTime;
      value.endsAt = payload.now + (value.pausedRemaining || value.restTime * 1000);
      value.pausedRemaining = null;
    },

    pauseTimer: ({ value }, { payload }: PayloadAction<TimerNowPayload>) => {
      if (value.endsAt === null) return;
      value.pausedRemaining = Math.max(0, value.endsAt - payload.now);
      value.endsAt = null;
    },

    /** Boutons −15 et +15 : change la durée réglée et le temps restant. */
    adjustTimer: ({ value }, { payload }: PayloadAction<AdjustTimerPayload>) => {
      const { delta, now, max } = payload;
      const min = Math.min(Math.abs(delta), value.restTime);
      const restTime = Math.min(max, Math.max(min, value.restTime + delta));
      const remaining = value.endsAt !== null ? value.endsAt - now : value.pausedRemaining;

      if (remaining === null) {
        value.restTime = restTime;
        value.totalTime = restTime;
        return;
      }
      if (remaining <= 0 && delta < 0) return;

      const adjusted = Math.max(MIN_REMAINING, Math.max(0, remaining) + delta * 1000);
      value.restTime = restTime;
      value.totalTime = Math.max(value.totalTime, adjusted / 1000);
      if (value.endsAt !== null) value.endsAt = now + adjusted;
      else value.pausedRemaining = adjusted;
    },

    /** Durée tapée. Un décompte déjà commencé n'est pas modifié. */
    setRestTime: ({ value }, { payload }: PayloadAction<number>) => {
      value.restTime = payload;
      if (value.endsAt === null && value.pausedRemaining === null) value.totalTime = payload;
    },

    /** Décompte terminé, ou passé. */
    finishTimer: ({ value }) => {
      value.endsAt = null;
      value.pausedRemaining = 0;
    },

    /** Le repos en cours est celui de cette série, déjà enregistrée. */
    markSetSaved: ({ value }, { payload }: PayloadAction<number>) => {
      value.savedSet = payload;
    },

    resetTimer: reset,
  },
  // Le minuteur ne survit pas à la séance.
  extraReducers: (builder) => {
    builder.addCase(resetCurrentWorkout, reset).addCase(addWorkoutInformation, reset);
  },
});

export const {
  initTimer,
  startTimer,
  pauseTimer,
  adjustTimer,
  setRestTime,
  finishTimer,
  markSetSaved,
  resetTimer,
} = timerSlice.actions;

export default timerSlice.reducer;
