import { useEffect, useReducer } from "react";
import { TimerState } from "../../../../../reducers/timer/timer.types";
import { getRemainingTime } from "../../timerScreen.service";

const REFRESH_INTERVAL = 250;

/** Temps restant en ms, relu sur l'heure réelle à chaque affichage. */
export function useRemainingTime(timer: TimerState): number {
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  const isRunning = timer.endsAt !== null;

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [isRunning]);

  return getRemainingTime(timer, Date.now());
}
