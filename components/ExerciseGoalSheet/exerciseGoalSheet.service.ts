import { CustomSet } from "../../shared/types";
import { hasVariedSets } from "../../utils/exerciseSets";
import { ExerciseFormField, ExerciseFormValues, getValuesFromSets } from "../ExerciseFormModal";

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
): [ExerciseFormField, string][] {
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

/** Même objectif pour chaque série, prêt à être adapté série par série. */
export function toVariedSets({ sets, reps, charge }: Goal): CustomSet[] {
  return Array.from({ length: sets }, () => ({ reps, weight: charge }));
}

/** Ajoute des séries identiques à la dernière, ou retire les dernières. */
export function resizeSets(sets: CustomSet[], count: number): CustomSet[] {
  return Array.from({ length: count }, (_, index) => ({ ...sets[Math.min(index, sets.length - 1)] }));
}

/** Objectif déjà fixé, pour le modifier. Si les séries diffèrent, chacune garde le sien. */
export function getValuesFromGoal(
  { customSets, rest }: { customSets: CustomSet[]; rest: number },
  isCardio: boolean,
): ExerciseFormValues {
  const values = getValuesFromSets(
    customSets.map(() => ({ ...customSets[0], rest })),
    isCardio,
  );
  if (isCardio || !hasVariedSets(customSets)) return values;
  return { ...values, variedSets: customSets.map(({ weight, reps }) => ({ weight, reps })) };
}
