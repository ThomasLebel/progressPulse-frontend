import { useState } from "react";

import { formatWeight, parseWeight } from "../stepWheel.service";

interface PerformanceInputsParams {
  isCardio: boolean;
  initialReps: number;
  initialWeight: number;
}

/** Saisie des reps et de la charge, avec sa validation. */
export function usePerformanceInputs({
  isCardio,
  initialReps,
  initialWeight,
}: PerformanceInputsParams) {
  const [reps, setReps] = useState(initialReps.toString());
  const [weight, setWeight] = useState(formatWeight(initialWeight));
  const [hasError, setHasError] = useState(false);
  // true quand l'utilisateur a validé sa saisie : les champs sont bloqués.
  const [isValidated, setIsValidated] = useState(false);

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

    /** Ajoute `amount` à la charge (l'enlève s'il est négatif), sans passer sous 0. */
    changeWeight(amount: number) {
      setWeight(formatWeight(Math.max(0, parseWeight(weight) + amount)));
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
