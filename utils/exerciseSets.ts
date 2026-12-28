import { CustomSet } from "../shared/types";

/** Les séries n'ont pas toutes le même objectif. */
export function hasVariedSets(sets: CustomSet[]): boolean {
  return sets.some(({ reps, weight }) => reps !== sets[0].reps || weight !== sets[0].weight);
}
