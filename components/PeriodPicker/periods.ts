export type StatsPeriod = "month" | "3months" | "6months" | "all";

/** Mêmes clés que `filterHistoryByPeriod`, dans pages/stats. */
export const PERIOD_OPTIONS: { value: StatsPeriod; label: string; shortLabel: string }[] = [
  { value: "month", label: "Ce mois-ci", shortLabel: "Ce mois-ci" },
  { value: "3months", label: "3 derniers mois", shortLabel: "3 mois" },
  { value: "6months", label: "6 derniers mois", shortLabel: "6 mois" },
  { value: "all", label: "Depuis toujours", shortLabel: "Toujours" },
];
