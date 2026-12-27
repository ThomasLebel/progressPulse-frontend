import { useState } from "react";

interface PerformanceInputsParams {
  isCardio: boolean;
  repsGoal: number;
  weightGoal: number;
}

/** Saisie des reps et de la charge, avec sa validation. */
export function usePerformanceInputs({
  isCardio,
  repsGoal,
  weightGoal,
}: PerformanceInputsParams) {
  const [reps, setReps] = useState(repsGoal.toString());
  const [weight, setWeight] = useState(weightGoal.toString());
  const [hasError, setHasError] = useState(false);
  // true quand l'utilisateur a validé sa saisie : les champs sont bloqués.
  const [isValidated, setIsValidated] = useState(false);

  const weightStep = isCardio ? 0.5 : 1.25;

  return {
    reps,
    setReps,
    weight,
    setWeight,
    hasError,
    isValidated,

    addRep() {
      setReps((parseInt(reps) + 1).toString());
    },

    removeRep() {
      if (reps === "0") return;
      setReps((parseInt(reps) - 1).toString());
    },

    addWeight() {
      setWeight((parseFloat(weight) + weightStep).toString());
    },

    removeWeight() {
      const newWeight = parseFloat(weight) - weightStep;
      setWeight(newWeight < 0 ? "0" : newWeight.toString());
    },

    /** Bloque les champs s'ils sont remplis, sinon affiche l'erreur. */
    validate() {
      const isValid = isCardio ? !!weight : !!reps && !!weight;
      setHasError(!isValid);
      setIsValidated(isValid);
    },

    /** Débloque les champs. */
    edit() {
      setIsValidated(false);
    },

    /** Indique si la saisie est validée, et affiche l'erreur si elle ne l'est pas. */
    checkValidated(): boolean {
      setHasError(!isValidated);
      return isValidated;
    },
  };
}
