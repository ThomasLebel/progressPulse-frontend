import {
  PerformanceSetInput,
  SessionExercise,
} from "../../../reducers/currentWorkout/currentWorkout.types";
import { CustomSet } from "../../../shared/types";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const getReps = (sets: CustomSet[]) => sum(sets.map(({ reps }) => reps));
const getVolume = (sets: CustomSet[]) => sum(sets.map(({ reps, weight }) => reps * weight));

/**
 * L'exercice terminé dépasse-t-il l'objectif ?
 * - Cardio : plus longtemps ou plus dur, sans baisser l'autre.
 * - Musculation : aucune série plus légère que prévu, et plus de volume (répétitions × charge)
 *   au total. Une série un peu plus courte peut ainsi être compensée par les autres.
 * - Sans charge prévue : autant de répétitions au total, avec plus de répétitions ou du lest.
 */
export function isGoalBeaten(
  { exercise, customSets, rest }: SessionExercise,
  doneSets: PerformanceSetInput[],
): boolean {
  if (customSets.length === 0 || doneSets.length < customSets.length) return false;

  if (exercise.muscleGroupe === "Cardio") {
    const [done] = doneSets;
    const [goal] = customSets;
    return (
      done.rest >= rest &&
      done.weight >= goal.weight &&
      (done.rest > rest || done.weight > goal.weight)
    );
  }

  const isAnySetWeaker = customSets.some(
    (goal, index) => doneSets[index].weight < goal.weight || doneSets[index].reps === 0,
  );
  if (isAnySetWeaker) return false;

  const goalVolume = getVolume(customSets);
  if (goalVolume > 0) return getVolume(doneSets) > goalVolume;
  const extraReps = getReps(doneSets) - getReps(customSets);
  return extraReps > 0 || (extraReps === 0 && getVolume(doneSets) > 0);
}

/** Objectif égal à ce qui vient d'être fait. Le repos de l'objectif ne change pas. */
export function getGoalFromSets(
  { exercise, rest }: SessionExercise,
  doneSets: PerformanceSetInput[],
): { customSets: CustomSet[]; rest: number } {
  if (exercise.muscleGroupe === "Cardio") {
    const [{ weight, rest: duration }] = doneSets;
    return { customSets: [{ weight, reps: 1 }], rest: duration };
  }
  return { customSets: doneSets.map(({ weight, reps }) => ({ weight, reps })), rest };
}
