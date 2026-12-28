import { AddExerciseSetPayload } from "../../../reducers/currentWorkout/currentWorkout.types";
import { TimerState } from "../../../reducers/timer/timer.types";
import { formatDecimal, formatDuration } from "../../../utils/format";

/** Pas des boutons autour de l'anneau et durée maximale, en secondes. */
export const REST_LIMITS = { step: 15, max: 3600 };
export const CARDIO_LIMITS = { step: 60, max: 300 * 60 };

/** Temps restant en ms. Sans décompte commencé, c'est la durée réglée. */
export function getRemainingTime(
  { endsAt, pausedRemaining, restTime }: TimerState,
  now: number,
): number {
  if (endsAt !== null) return Math.max(0, endsAt - now);
  return pausedRemaining ?? restTime * 1000;
}

/**
 * Le minuteur retrouvé en ouvrant l'écran est-il encore valable ? Non s'il n'a pas commencé,
 * s'il est terminé, ou s'il était le repos d'une autre série.
 */
export function isTimerActive(timer: TimerState, doneSets: number, now: number): boolean {
  if (timer.savedSet !== null && timer.savedSet !== doneSets) return false;
  if (timer.endsAt === null) return !!timer.pausedRemaining;
  // Un décompte fini sans série enregistrée doit encore sonner.
  return timer.savedSet === null || timer.endsAt > now;
}

export function getStartLabel(timer: TimerState): string {
  if (timer.endsAt !== null) return "Pause";
  return timer.pausedRemaining ? "Reprendre" : "Démarrer";
}

interface SubtitleParams {
  isCardio: boolean;
  goalTime: number;
  goalWeight: number;
  setNumber: number;
  nbSets: number;
  isSaved: boolean;
}

export function getSubtitle(params: SubtitleParams): string {
  const { isCardio, goalTime, goalWeight, setNumber, nbSets, isSaved } = params;
  if (isCardio) {
    return `Cardio · objectif ${formatDuration(goalTime)}, niveau ${formatDecimal(goalWeight)}`;
  }
  return `Série ${setNumber} / ${nbSets}${isSaved ? " enregistrée" : ""}`;
}

interface SetParams {
  exerciseID: string;
  isCardio: boolean;
  weight: number;
  reps: number;
  restTime: number;
}

/** Série à enregistrer. En cardio, `rest` est la durée de l'effort et `weight` la résistance. */
export function buildSetPayload({
  exerciseID,
  isCardio,
  weight,
  reps,
  restTime,
}: SetParams): AddExerciseSetPayload {
  return { exerciseID, weight, reps: isCardio ? 1 : reps, rest: restTime };
}
