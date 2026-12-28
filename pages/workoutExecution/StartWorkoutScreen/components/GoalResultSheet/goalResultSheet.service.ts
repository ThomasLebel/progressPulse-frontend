import { formatExerciseGoal } from "../../../../../components/ExerciseRow";
import { toCustomSets } from "../../../../../services/progression";
import { formatDecimal, formatKilos } from "../../../../../utils/format";
import { formatSet } from "../../../ExerciceScreen/exercice.service";
import { GoalResult } from "../../hooks/useGoalProgression";

export function isCardioResult({ exercise }: GoalResult): boolean {
  return exercise.exercise.muscleGroupe === "Cardio";
}

/** « 10 · 10 · 10 · 9 × 50 kg », ou chaque série avec sa charge si elle a changé. */
function formatDoneSets(result: GoalResult): string {
  const { doneSets } = result;
  if (isCardioResult(result)) return formatSet(doneSets[0], true);
  const [{ weight }] = doneSets;
  if (doneSets.some((set) => set.weight !== weight)) {
    return doneSets.map((set) => `${set.reps} × ${formatDecimal(set.weight)}`).join(" · ");
  }
  const reps = doneSets.map((set) => set.reps).join(" · ");
  return weight > 0 ? `${reps} × ${formatKilos(weight)}` : reps;
}

export function getSummaryRows(result: GoalResult) {
  const { exercise, proposal } = result;
  const isCardio = isCardioResult(result);
  // Le repos n'aide pas à comparer. En cardio, c'est la durée.
  const { customSets, rest } = exercise;
  const rows = [
    {
      label: "Objectif",
      value: formatExerciseGoal({ customSets, rest: isCardio ? rest : 0 }, isCardio),
    },
    { label: "Réalisé", value: formatDoneSets(result) },
  ];
  if (isCardio && proposal) {
    const next = { customSets: toCustomSets(proposal), rest: proposal.rest };
    rows.push({ label: "Prochain objectif", value: formatExerciseGoal(next, true) });
  }
  return rows;
}

export function getSheetTexts({ type, exercise }: GoalResult) {
  const { name } = exercise.exercise;
  return type === "reached"
    ? { icon: "trophy" as const, title: "Bravo, objectif atteint !", text: name }
    : {
        icon: "haltere" as const,
        title: "On ajuste l’objectif ?",
        text: `${name} : plusieurs séances de suite loin de l’objectif. Baisse un peu pour mieux repartir.`,
      };
}
