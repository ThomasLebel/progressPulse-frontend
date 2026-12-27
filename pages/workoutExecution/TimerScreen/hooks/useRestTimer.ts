import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { RootState } from "../../../../reducers/store.types";
import {
  initTimer,
  setTimerTime,
  startTimer,
  stopTimer,
} from "../../../../reducers/timer";
import {
  cancelNotification,
  scheduleTimerNotification,
} from "../../../../utils/notifications";
import {
  convertRestTime,
  formatMinuteTime,
  formatSecondTime,
} from "../timerScreen.service";

interface RestTimerParams {
  workoutID: string;
  exerciseID: string;
  restTime: number;
}

/** Minuteur de repos : temps affiché, démarrage, arrêt et notification de fin. */
export function useRestTimer({
  workoutID,
  exerciseID,
  restTime,
}: RestTimerParams) {
  const dispatch = useDispatch();
  const timerState = useSelector((state: RootState) => state.timer.value);
  const notifIdRef = useRef<string | null>(null);

  const { minutes: restMinutes, seconds: restSeconds } =
    convertRestTime(restTime);

  // Initialise le timer au montage si l'exercice a changé
  useEffect(() => {
    if (timerState.exerciseID !== exerciseID) {
      dispatch(
        initTimer({ exerciseID, minutes: restMinutes, secondes: restSeconds }),
      );
    }
  }, [exerciseID]); // eslint-disable-line react-hooks/exhaustive-deps

  // Si le timer appartient à un autre exercice, on affiche le temps de repos
  // de l'exercice courant le temps que le useEffect dispatch initTimer.
  const isCurrentExercise = timerState.exerciseID === exerciseID;

  const minutes = isCurrentExercise ? timerState.minutes : restMinutes;
  const secondes = isCurrentExercise ? timerState.secondes : restSeconds;
  const isPlaying = isCurrentExercise ? timerState.isPlaying : false;
  const isVisible = isCurrentExercise ? timerState.isTimerVisible : false;

  const fullTime = parseInt(minutes) * 60 + parseFloat(secondes);

  // Si le timer tourne et qu'on revient sur l'écran, on passe directement
  // le temps restant comme `duration` — évite d'utiliser `initialRemainingTime`
  // qui provoque un `onComplete` immédiat sur certaines versions de la lib.
  const duration =
    isCurrentExercise && timerState.isPlaying && timerState.startedAt !== null
      ? Math.max(
          1,
          fullTime - Math.floor((Date.now() - timerState.startedAt) / 1000),
        )
      : fullTime;

  // Clé utilisée sur CountdownCircleTimer pour forcer le remount
  // uniquement quand un nouveau décompte démarre (pas lors d'un retour écran).
  const countdownKey = timerState.startedAt ?? 0;

  function cancelPendingNotif() {
    if (notifIdRef.current) {
      cancelNotification(notifIdRef.current);
      notifIdRef.current = null;
    }
  }

  function setTime(time: { minutes?: number; seconds?: number }) {
    const m = formatMinuteTime(time);
    const s = formatSecondTime(time);
    if (m !== undefined && s !== undefined) {
      dispatch(setTimerTime({ minutes: m, secondes: s }));
    }
  }

  return {
    minutes,
    secondes,
    duration,
    countdownKey,
    isPlaying,
    isVisible,
    setTime,

    async start() {
      dispatch(startTimer({ startedAt: Date.now() }));
      notifIdRef.current = await scheduleTimerNotification(duration, {
        exerciseID,
        workoutID,
      });
    },

    stop() {
      cancelPendingNotif();
      dispatch(stopTimer());
    },

    /** Arrête le timer et remet le temps de repos par défaut de l'exercice. */
    reset() {
      cancelPendingNotif();
      dispatch(
        initTimer({ exerciseID, minutes: restMinutes, secondes: restSeconds }),
      );
    },

    /** Ajoute 15 secondes. */
    addTime() {
      if (secondes === "45") {
        setTime({ minutes: parseInt(minutes) + 1, seconds: 0 });
      } else {
        setTime({ minutes: parseInt(minutes), seconds: parseInt(secondes) + 15 });
      }
    },

    /** Enlève 15 secondes. */
    removeTime() {
      if (secondes === "00" && minutes === "00") return;
      if (secondes === "00") {
        setTime({ minutes: parseInt(minutes) - 1, seconds: 45 });
      } else {
        setTime({ minutes: parseInt(minutes), seconds: parseInt(secondes) - 15 });
      }
    },
  };
}
