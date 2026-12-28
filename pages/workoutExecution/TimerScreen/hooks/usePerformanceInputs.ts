import { useState } from "react";
import { StepSign } from "../../../../components/Stepper";

interface PerformanceInputsParams {
  initialReps: number;
  initialWeight: number;
}

export const REPS_LIMITS = { min: 0, max: 999 };
export const WEIGHT_LIMITS = { min: 0, max: 999 };

/** Saisie des répétitions et de la charge, ou de la résistance en cardio. */
export function usePerformanceInputs({ initialReps, initialWeight }: PerformanceInputsParams) {
  const [reps, setReps] = useState(initialReps);
  const [weight, setWeight] = useState(initialWeight);

  return {
    reps,
    setReps,
    weight,
    setWeight,

    moveWeight(sign: StepSign, step: number) {
      setWeight((current) => {
        const next = Math.min(WEIGHT_LIMITS.max, Math.max(WEIGHT_LIMITS.min, current + sign * step));
        return Math.round(next * 100) / 100;
      });
    },
  };
}
