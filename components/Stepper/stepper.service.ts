import { formatClock, formatDecimal } from "../../utils/format";

/** duration : en secondes, affichée « 1:30 ». */
export type StepperKind = "integer" | "decimal" | "duration";

export interface StepperRules {
  kind: StepperKind;
  step: number;
  min: number;
  max: number;
}

const FORBIDDEN_CHARACTERS: Record<StepperKind, RegExp> = {
  integer: /[^0-9]/g,
  decimal: /[^0-9.,]/g,
  duration: /[^0-9:]/g,
};
const MAX_LENGTH = 6;

export function cleanText(text: string, kind: StepperKind): string {
  return text.replace(FORBIDDEN_CHARACTERS[kind], "").slice(0, MAX_LENGTH);
}

export function formatValue(value: number, kind: StepperKind): string {
  return kind === "duration" ? formatClock(value) : formatDecimal(value);
}

export function clampValue(value: number, { min, max }: StepperRules): number {
  return Math.round(Math.min(max, Math.max(min, value)) * 100) / 100;
}

/** « 1:30 » et « 130 » : 1 min 30. « 90 » : 90 secondes. « 2 » : 2 minutes. */
function parseDuration(text: string): number | null {
  const clock = text.match(/^(\d{1,2}):(\d{1,2})$/);
  if (clock) return Number(clock[1]) * 60 + Number(clock[2]);
  if (!/^\d{1,4}$/.test(text)) return null;
  if (text.length === 1) return Number(text) * 60;
  return Number(text.slice(0, -2)) * 60 + Number(text.slice(-2));
}

/** Valeur tapée, ramenée aux limites. `null` si le texte est vide ou illisible. */
export function parseValue(text: string, rules: StepperRules): number | null {
  if (rules.kind === "duration") {
    const seconds = parseDuration(text.trim());
    return seconds === null ? null : clampValue(seconds, rules);
  }
  const normalized = text.trim().replace(",", ".");
  const number = Number(normalized);
  if (!/\d/.test(normalized) || isNaN(number)) return null;
  return clampValue(number, rules);
}
