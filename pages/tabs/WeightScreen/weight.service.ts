import moment from "moment";
import "moment/locale/fr";
import { FitnessTarget, WeightEntry } from "../../../shared/types";
import { formatKilos } from "../../../utils/format";

/** Limites de la maquette, en kilos. */
export const WEIGHT_RULES = { step: 0.1, min: 30, max: 250 };
/** Point de départ du réglage quand aucun poids n'est connu. */
const DEFAULT_WEIGHT = 70;
const MAX_CHART_POINTS = 15;

/** Champs vides tant que l'utilisateur n'a pas défini d'objectif. */
type Target = FitnessTarget | Record<string, never>;

/** Dernier poids enregistré, ou 0 si absent. */
export function getCurrentWeight(weights: WeightEntry[]): number {
  return weights.at(-1)?.weight ?? 0;
}

/** Poids de départ de l'objectif, sinon première pesée, sinon 0. */
export function getStartWeight(weights: WeightEntry[], target: Target): number {
  return target.initialWeight || weights[0]?.weight || 0;
}

export function formatWeight(weight: number | undefined): string {
  return weight ? formatKilos(weight) : "–";
}

/** « Pour le 1 mars 2027 » */
export function formatTargetDate(date: string): string {
  return `Pour le ${moment(date).format("D MMMM YYYY")}`;
}

/** « 01/03/2027 » */
export function formatDateField(date: Date): string {
  return moment(date).format("DD/MM/YYYY");
}

/**
 * Avancement de 0 à 1, dans les deux sens : perte ou prise de poids.
 * 0 si l'objectif est égal au départ.
 */
export function computeProgressValue(
  initialWeight: number,
  currentWeight: number,
  targetWeight: number,
): number {
  if (initialWeight === targetWeight) return 0;
  const raw = (initialWeight - currentWeight) / (initialWeight - targetWeight);
  return Math.min(1, Math.max(0, raw));
}

/** Avancement de 0 à 100, arrondi en dessous : 100 % seulement une fois l'objectif atteint. */
export function computeProgressPercent(
  initialWeight: number,
  currentWeight: number,
  targetWeight: number,
): number {
  if (initialWeight === targetWeight) return 0;
  const raw = Math.floor(
    ((initialWeight - currentWeight) * 100) / (initialWeight - targetWeight),
  );
  return Math.min(100, Math.max(0, raw));
}

function sortByDate(weights: WeightEntry[]): WeightEntry[] {
  return [...weights].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

/** Les 15 dernières pesées, de la plus ancienne à la plus récente. */
export function getWeightChartPoints(weights: WeightEntry[]) {
  return sortByDate(weights)
    .slice(-MAX_CHART_POINTS)
    .map(({ weight, date }) => ({ value: weight, date: moment(date).format("D MMM") }));
}

/** Toutes les pesées, de la plus récente à la plus ancienne. */
export function getWeightHistoryRows(weights: WeightEntry[]) {
  return sortByDate(weights)
    .reverse()
    .map(({ weight, date }) => ({
      label: formatKilos(weight),
      value: moment(date).format("D MMM YYYY"),
      isLabelStrong: true,
    }));
}

/** Valeur proposée à l'ouverture de « Ajoute ton poids ». */
export function getDefaultWeight(weights: WeightEntry[]): number {
  return getCurrentWeight(weights) || DEFAULT_WEIGHT;
}

export interface TargetForm {
  initialWeight: number;
  weight: number;
  date: Date;
}

/**
 * Valeurs proposées à l'ouverture de « Définis ton objectif ». Le départ est le poids actuel,
 * et non l'ancien départ : il est enregistré comme pesée du jour.
 */
export function getDefaultTargetForm(weights: WeightEntry[], target: Target): TargetForm {
  const now = new Date();
  const targetDate = target.date ? new Date(target.date) : now;
  const initialWeight = getDefaultWeight(weights);
  return {
    initialWeight,
    weight: target.weight || initialWeight,
    date: targetDate > now ? targetDate : now,
  };
}
