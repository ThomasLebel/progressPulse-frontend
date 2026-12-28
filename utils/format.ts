/** Espace insécable : un nombre ne se sépare pas de son unité en fin de ligne. */
const NBSP = "\u00A0";

/** 72.5 → « 72,5 », au centième près. */
export function formatDecimal(value: number): string {
  return String(Math.round(value * 100) / 100).replace(".", ",");
}

export function formatKilos(value: number): string {
  return `${formatDecimal(value)}${NBSP}kg`;
}

/** Temps qui défile ou se règle : 90 → « 1:30 ». */
export function formatClock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Durée dans un résumé : 90 → « 1 min 30 », 120 → « 2 min », 45 → « 45 s ». */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (minutes === 0) return `${rest}${NBSP}s`;
  const suffix = rest > 0 ? `${NBSP}${String(rest).padStart(2, "0")}` : "";
  return `${minutes}${NBSP}min${suffix}`;
}
