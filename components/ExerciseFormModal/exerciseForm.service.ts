import { WorkoutExerciseCreation } from "../../reducers/workoutCreation/workoutCreation.types";
import {
  CustomSet,
  Exercise,
  PerformanceSet,
  WorkoutExercise,
  WorkoutHistory,
} from "../../shared/types";

/** Saisie telle qu'affichée. Pour le cardio, le repos est la durée en heures et minutes. */
export interface ExerciseFormValues {
  charge: string;
  nbSets: string;
  nbReps: string;
  restMinutes: string;
  restSeconds: string;
  /** Objectif propre à chaque série, à la place de `nbReps` et `charge`. Musculation seulement. */
  variedSets?: CustomSet[];
}

/** Champs saisis comme du texte. */
export type ExerciseFormField = Exclude<keyof ExerciseFormValues, "variedSets">;

export const DEFAULT_FORM_VALUES: ExerciseFormValues = {
  charge: "",
  nbSets: "",
  nbReps: "",
  restMinutes: "1",
  restSeconds: "00",
};

export const EMPTY_FORM_VALUES: ExerciseFormValues = {
  ...DEFAULT_FORM_VALUES,
  restMinutes: "",
  restSeconds: "",
};

const toNumber = (value: string) => parseFloat(value.replace(",", "."));

export function areFormValuesValid(
  values: ExerciseFormValues,
  isCardio: boolean,
): boolean {
  const { charge, nbSets, nbReps, restMinutes, restSeconds } = values;
  const required = isCardio
    ? [charge, restMinutes, restSeconds]
    : [charge, nbReps, restMinutes, restSeconds];
  // Au moins une série : les écrans de séance lisent toujours la première.
  return (
    required.every((value) => !isNaN(toNumber(value))) &&
    (isCardio || parseInt(nbSets) >= 1)
  );
}

export function buildExercise(
  exercise: Pick<Exercise, "_id" | "name" | "muscleGroupe">,
  values: ExerciseFormValues,
): WorkoutExerciseCreation {
  const isCardio = exercise.muscleGroupe === "Cardio";
  const rest =
    parseInt(values.restMinutes) * 60 + parseInt(values.restSeconds);
  const set = {
    weight: toNumber(values.charge),
    reps: isCardio ? 1 : parseInt(values.nbReps),
  };
  return {
    exercise: exercise._id,
    exerciseName: exercise.name,
    muscleGroup: exercise.muscleGroupe,
    rest: isCardio ? rest * 60 : rest,
    customSets:
      !isCardio && values.variedSets
        ? values.variedSets
        : Array.from(
            { length: isCardio ? 1 : parseInt(values.nbSets) },
            () => ({ ...set }),
          ),
  };
}

/** Exercice saisi, au format d'une séance. */
export function toWorkoutExercise(
  exercise: Exercise,
  { rest, customSets }: WorkoutExerciseCreation,
): WorkoutExercise {
  return { exercise, rest, customSets };
}

/** Séries de la dernière séance où l'exercice a été fait, tous programmes confondus. */
export function getLastSets(
  history: WorkoutHistory[],
  exerciseID: string,
): PerformanceSet[] | undefined {
  let lastTime = -Infinity;
  let lastSets: PerformanceSet[] | undefined;
  for (const { date, performances } of history) {
    const time = new Date(date).getTime();
    if (time <= lastTime) continue;
    const performance = performances.find(({ exercise, sets }) => {
      // `exercise` est null si l'exercice a été supprimé de la base.
      const id = typeof exercise === "string" ? exercise : exercise?._id;
      return id === exerciseID && sets.length > 0;
    });
    if (performance) {
      lastTime = time;
      lastSets = performance.sets;
    }
  }
  return lastSets;
}

/** Saisie préremplie avec la dernière série faite. */
export function getValuesFromSets(
  sets: PerformanceSet[],
  isCardio: boolean,
): ExerciseFormValues {
  const { weight, reps, rest } = sets[sets.length - 1];
  const smallUnits = isCardio ? Math.floor(rest / 60) : rest;
  return {
    charge: weight.toString().replace(".", ","),
    nbSets: sets.length.toString(),
    nbReps: reps.toString(),
    restMinutes: Math.floor(smallUnits / 60).toString(),
    restSeconds: (smallUnits % 60).toString().padStart(2, "0"),
  };
}
