const COMMON_STEPS = [0.5, 1, 1.25, 2.5, 5];

/** Pas proposés par la molette, du plus petit au plus grand, dont celui de l'exercice. */
export function getSteps(...exerciseSteps: number[]): number[] {
  return [...new Set([...COMMON_STEPS, ...exerciseSteps])].sort((a, b) => a - b);
}

/** Distance (px) que le doigt doit parcourir pour tourner la molette d'un cran. */
const PIXELS_PER_STEP = 32;

/** Angle (degrés) entre deux nombres de la couronne. */
const ANGLE_PER_STEP = 36;

const CROWN_RADIUS = 92;
const SMALL_SCALE = 0.6;
const AIMED_SCALE = 1.14;

/** Écart entre deux points échantillonnés pour animer la couronne. */
const SAMPLE_GAP = 0.25;

export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Position de la molette après un glissement. Glisser vers la droite
 * choisit un nombre plus grand.
 */
export function getDraggedPosition(
  startPosition: number,
  dragX: number,
  lastIndex: number,
): number {
  const position = startPosition + dragX / PIXELS_PER_STEP;
  return Math.max(0, Math.min(lastIndex, position));
}

/**
 * Place un nombre autour du bouton selon sa distance (en crans) au sommet.
 * Au sommet il est grand et opaque, puis il rétrécit et s'efface.
 */
function getNumberLayout(distance: number) {
  const nearness = Math.exp(-3 * distance * distance);
  const angle = toRadians(distance * ANGLE_PER_STEP);
  const radius = CROWN_RADIUS + 8 * nearness;

  return {
    x: radius * Math.sin(angle),
    y: -radius * Math.cos(angle),
    scale: SMALL_SCALE + (AIMED_SCALE - SMALL_SCALE) * nearness,
    opacity: Math.max(0, Math.min(1, 1.2 - Math.abs(distance) * 0.35)),
  };
}

/** Plages d'interpolation d'un nombre pour toutes les positions de la molette. */
export function getNumberInterpolation(index: number, lastIndex: number) {
  const inputRange: number[] = [];
  for (let p = 0; p <= lastIndex; p += SAMPLE_GAP) inputRange.push(p);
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
  steps: number[],
): number | null {
  let closest: number | null = null;
  let closestDistance = 28;

  steps.forEach((_, index) => {
    const layout = getNumberLayout(index - position);
    const distance = Math.hypot(layout.x - x, layout.y - y);
    if (layout.opacity > 0.1 && distance < closestDistance) {
      closest = index;
      closestDistance = distance;
    }
  });

  return closest;
}
