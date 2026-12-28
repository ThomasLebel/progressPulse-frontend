import { CustomSet } from "../../shared/types";
import { ExerciseFormValues, getValuesFromSets } from "../ExerciseFormModal";

/** Saisie en nombres. `rest` est en secondes, `duration` en minutes. */
interface Goal {
  sets: number;
  reps: number;
  charge: number;
  rest: number;
  duration: number;
}

const toNumber = (text: string) => parseFloat(text.replace(",", ".")) || 0;

export function readGoal(values: ExerciseFormValues, isCardio: boolean): Goal {
  // Pour le cardio, `restMinutes` et `restSeconds` sont des heures et des minutes.
  const time = toNumber(values.restMinutes) * 60 + toNumber(values.restSeconds);
  return {
    sets: toNumber(values.nbSets),
    reps: toNumber(values.nbReps),
    charge: toNumber(values.charge),
    rest: isCardio ? 0 : time,
    duration: isCardio ? time : 0,
  };
}

/** Champs du formulaire à modifier quand un réglage change. */
export function getGoalChanges(
  field: keyof Goal,
  value: number,
): [keyof ExerciseFormValues, string][] {
  switch (field) {
    case "sets":
      return [["nbSets", String(value)]];
    case "reps":
      return [["nbReps", String(value)]];
    case "charge":
      return [["charge", String(value).replace(".", ",")]];
    case "rest":
    case "duration":
      return [
        ["restMinutes", String(Math.floor(value / 60))],
        ["restSeconds", String(value % 60).padStart(2, "0")],
      ];
  }
}

/** Objectif proposé pour un exercice jamais fait. */
export function getDefaultGoalValues(isCardio: boolean): ExerciseFormValues {
  return isCardio
    ? { charge: "5", nbSets: "1", nbReps: "1", restMinutes: "0", restSeconds: "20" }
    : { charge: "0", nbSets: "3", nbReps: "10", restMinutes: "1", restSeconds: "30" };
}

/** Objectif déjà fixé, pour le modifier. La première série sert d'objectif, comme dans la liste. */
export function getValuesFromGoal(
  { customSets, rest, weightStep }: { customSets: CustomSet[]; rest: number; weightStep?: number },
  isCardio: boolean,
): ExerciseFormValues {
  const values = getValuesFromSets(
    customSets.map(() => ({ ...customSets[0], rest })),
    isCardio,
  );
  return weightStep ? { ...values, weightStep: String(weightStep) } : values;
}
