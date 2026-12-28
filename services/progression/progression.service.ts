import { CustomSet, PerformanceSet, WorkoutExercise } from "../../shared/types";

/**
 * Double progression : pour une charge, 8, 10 puis 12 répétitions, puis on augmente la charge
 * et on repart à 8. Après plusieurs séances loin de l'objectif, on redescend d'un palier.
 */
const REPS_STEPS = [8, 10, 12];
/** Palier en plus quand la charge augmenterait trop d'un coup, par exemple de 10 à 12 kg. */
const EXTRA_REPS_STEP = 15;
const MAX_WEIGHT_INCREASE = 0.1;

/** Part de l'objectif sous laquelle la séance est « loin » du compte. */
const FAR_RATIO = 0.9;
export const MISSES_BEFORE_LOWERING = 3;

export const DEFAULT_WEIGHT_STEP = 2.5;
export const WEIGHT_STEP_LIMITS = { min: 0.5, max: 50 };

type ExerciseGoal = Pick<WorkoutExercise, "exercise" | "customSets" | "rest">;

/** Objectif proposé, le même pour toutes les séries. En cardio, `rest` est la durée. */
export interface GoalProposal {
  sets: number;
  reps: number;
  weight: number;
  rest: number;
}

/** close : raté de peu, l'objectif ne change pas. */
type Outcome = "reached" | "close" | "far";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const round = (weight: number) => Math.round(weight * 100) / 100;
const getReps = (sets: CustomSet[]) => sum(sets.map(({ reps }) => reps));
const getVolume = (sets: CustomSet[]) => sum(sets.map(({ reps, weight }) => reps * weight));
const getMin = (sets: CustomSet[]) => ({
  reps: Math.min(...sets.map(({ reps }) => reps)),
  weight: Math.min(...sets.map(({ weight }) => weight)),
});
const getAverageReps = (sets: CustomSet[]) => Math.floor(getReps(sets) / sets.length);

const isCardio = ({ exercise }: ExerciseGoal) => exercise.muscleGroupe === "Cardio";
const isBodyweight = ({ customSets }: ExerciseGoal) => getVolume(customSets) === 0;

function getRepsSteps(weight: number, weightStep: number): number[] {
  return weightStep > weight * MAX_WEIGHT_INCREASE ? [...REPS_STEPS, EXTRA_REPS_STEP] : REPS_STEPS;
}

export function areSetsDone({ customSets }: ExerciseGoal, doneSets: PerformanceSet[]): boolean {
  return customSets.length > 0 && doneSets.length >= customSets.length;
}

/** À appeler une fois toutes les séries faites. */
export function getOutcome(goal: ExerciseGoal, doneSets: PerformanceSet[]): Outcome {
  const { customSets, rest } = goal;
  if (isCardio(goal)) {
    const [done] = doneSets;
    return done.rest >= rest && done.weight >= customSets[0].weight ? "reached" : "close";
  }
  const done = doneSets.slice(0, customSets.length);
  const isLighter = customSets.some(({ weight }, index) => done[index].weight < weight);
  if (!isLighter && customSets.every(({ reps }, index) => done[index].reps >= reps)) {
    return "reached";
  }
  // Une charge plus lourde que prévu compense des répétitions en moins.
  const ratio = isBodyweight(goal)
    ? getReps(done) / getReps(customSets)
    : getVolume(done) / getVolume(customSets);
  return isLighter || ratio < FAR_RATIO ? "far" : "close";
}

/** Objectif suivant après une réussite. `null` s'il n'y a rien de mieux à proposer. */
export function getNextGoal(
  goal: ExerciseGoal,
  doneSets: PerformanceSet[],
  weightStep: number,
): GoalProposal | null {
  const { customSets, rest } = goal;
  const sets = customSets.length;

  // Cardio et poids du corps : pas de palier, la performance devient l'objectif.
  if (isCardio(goal)) {
    const [done] = doneSets;
    const isBetter = done.rest > rest || done.weight > customSets[0].weight;
    return isBetter ? { sets: 1, reps: 1, weight: done.weight, rest: done.rest } : null;
  }
  const done = getMin(doneSets.slice(0, sets));
  if (isBodyweight(goal)) {
    const reps = getAverageReps(doneSets.slice(0, sets));
    const isBetter = reps > getAverageReps(customSets) || done.weight > 0;
    return isBetter ? { sets, reps, weight: done.weight, rest } : null;
  }

  // Charge différente selon la série (séances prédéfinies) : la plus lourde pour toutes.
  const heaviest = Math.max(...customSets.map(({ weight }) => weight));
  if (customSets.some(({ weight }) => weight !== heaviest)) {
    const heaviestSets = customSets.filter(({ weight }) => weight === heaviest);
    return { sets, ...getMin(heaviestSets), rest };
  }
  // Le palier part de ce qui a été fait : 4 × 12 au lieu de 4 × 10 passe à la charge suivante.
  const reps = getRepsSteps(done.weight, weightStep).find((step) => step > done.reps);
  return reps
    ? { sets, reps, weight: done.weight, rest }
    : { sets, reps: REPS_STEPS[0], weight: round(done.weight + weightStep), rest };
}

/** Palier d'avant, quand l'objectif est trop dur. `null` s'il n'y a pas plus facile. */
export function getLowerGoal(
  goal: ExerciseGoal,
  doneSets: PerformanceSet[],
  weightStep: number,
): GoalProposal | null {
  const { customSets, rest } = goal;
  if (isCardio(goal)) return null;
  const sets = customSets.length;
  const { reps, weight } = getMin(customSets);

  if (isBodyweight(goal)) {
    const doneReps = getAverageReps(doneSets.slice(0, sets));
    return doneReps > 0 && doneReps < reps ? { sets, reps: doneReps, weight, rest } : null;
  }
  // Séries différentes : la plus facile, partout, est déjà un palier plus bas.
  if (customSets.some((set) => set.reps !== reps || set.weight !== weight)) {
    return { sets, reps, weight, rest };
  }
  const lowerReps = getRepsSteps(weight, weightStep).filter((step) => step < reps).pop();
  if (lowerReps) return { sets, reps: lowerReps, weight, rest };
  const lowerWeight = round(weight - weightStep);
  if (lowerWeight <= 0) return null;
  return { sets, reps: getRepsSteps(lowerWeight, weightStep).pop()!, weight: lowerWeight, rest };
}

/** Séances de suite loin de l'objectif, une fois celle-ci comptée. */
export function countMisses(
  goal: ExerciseGoal & Pick<WorkoutExercise, "missedCount">,
  doneSets: PerformanceSet[],
): number {
  return getOutcome(goal, doneSets) === "far" ? (goal.missedCount ?? 0) + 1 : 0;
}

export function toCustomSets({ sets, reps, weight }: GoalProposal): CustomSet[] {
  return Array.from({ length: sets }, () => ({ reps, weight }));
}
