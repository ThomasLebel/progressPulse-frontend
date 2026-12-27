/** Pas proposés par la molette, du plus petit au plus grand. */
export const STEPS = [0.5, 1, 1.25, 2.5, 5];

export const LAST_STEP_INDEX = STEPS.length - 1;

/** Distance (px) que le doigt doit parcourir pour tourner la molette d'un cran. */
const PIXELS_PER_STEP = 40;

/** Angle (degrés) entre deux nombres de la couronne. */
const ANGLE_PER_STEP = 36;

const CROWN_RADIUS = 88;
const SMALL_SCALE = 0.47;

/** Écart entre deux points échantillonnés pour animer la couronne. */
const SAMPLE_GAP = 0.25;

export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/** Affiche un nombre avec une virgule et sans zéro inutile (1.25 → "1,25"). */
export function formatWeight(weight: number): string {
  return String(Number(weight.toFixed(2))).replace(".", ",");
}

/** Lit une saisie avec virgule ou point. Un champ vide vaut 0. */
export function parseWeight(weight: string): number {
  return parseFloat(weight.replace(",", ".")) || 0;
}

/**
 * Position de la molette après un glissement. La couronne suit le doigt :
 * glisser vers la gauche amène les nombres plus grands.
 */
export function getDraggedPosition(
  startPosition: number,
  dragX: number,
): number {
  const position = startPosition - dragX / PIXELS_PER_STEP;
  return Math.max(0, Math.min(LAST_STEP_INDEX, position));
}

/**
 * Place un nombre autour du bouton selon sa distance (en crans) au sommet.
 * Au sommet il est grand et opaque, puis il rétrécit et s'efface.
 */
function getNumberLayout(distance: number) {
  const nearness = Math.exp(-3 * distance * distance);
  const angle = toRadians(distance * ANGLE_PER_STEP);
  const radius = CROWN_RADIUS + 14 * nearness;

  return {
    x: radius * Math.sin(angle),
    y: -radius * Math.cos(angle),
    scale: SMALL_SCALE + (1 - SMALL_SCALE) * nearness,
    opacity: Math.max(0, Math.min(1, 1.05 - Math.abs(distance) * 0.36)),
  };
}

/** Plages d'interpolation d'un nombre pour toutes les positions de la molette. */
export function getNumberInterpolation(index: number) {
  const inputRange: number[] = [];
  for (let p = 0; p <= LAST_STEP_INDEX; p += SAMPLE_GAP) inputRange.push(p);
  const layouts = inputRange.map((p) => getNumberLayout(index - p));

  return {
    inputRange,
    x: layouts.map((l) => l.x),
    y: layouts.map((l) => l.y),
    scale: layouts.map((l) => l.scale),
    opacity: layouts.map((l) => l.opacity),
  };
}

/**
 * Index du nombre touché, ou null si le doigt est à côté.
 * `x` et `y` sont relatifs au centre du bouton.
 */
export function findTouchedIndex(
  x: number,
  y: number,
  position: number,
): number | null {
  let closest: number | null = null;
  let closestDistance = 28;

  STEPS.forEach((_, index) => {
    const layout = getNumberLayout(index - position);
    const distance = Math.hypot(layout.x - x, layout.y - y);
    if (layout.opacity > 0.1 && distance < closestDistance) {
      closest = index;
      closestDistance = distance;
    }
  });

  return closest;
}
