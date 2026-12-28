import type { IconName } from "./Icon";

export interface WorkoutLogo {
  /** Nom enregistré dans `workout.image`. Ne pas le changer : il est déjà en base. */
  value: string;
  icon: IconName;
  accessibilityLabel: string;
}

export const WORKOUT_LOGOS: WorkoutLogo[] = [
  { value: "dumbbell", icon: "haltere", accessibilityLabel: "Logo haltère" },
  { value: "fire", icon: "flamme", accessibilityLabel: "Logo flamme" },
  { value: "bolt", icon: "eclair", accessibilityLabel: "Logo éclair" },
  { value: "rocket", icon: "fusee", accessibilityLabel: "Logo fusée" },
  { value: "bomb", icon: "bombe", accessibilityLabel: "Logo bombe" },
  { value: "heart", icon: "coeur", accessibilityLabel: "Logo cœur" },
  { value: "heart-circle-bolt", icon: "heart-circle-bolt", accessibilityLabel: "Logo cœur et éclair" },
  { value: "explosion", icon: "explosion", accessibilityLabel: "Logo explosion" },
  { value: "weight-hanging", icon: "weight-hanging", accessibilityLabel: "Logo poids" },
  { value: "trophy", icon: "trophy", accessibilityLabel: "Logo trophée" },
  { value: "medal", icon: "medal", accessibilityLabel: "Logo médaille" },
  { value: "crown", icon: "crown", accessibilityLabel: "Logo couronne" },
  { value: "star", icon: "star", accessibilityLabel: "Logo étoile" },
  { value: "shield", icon: "shield", accessibilityLabel: "Logo bouclier" },
  { value: "stopwatch", icon: "stopwatch", accessibilityLabel: "Logo chronomètre" },
  { value: "hand-fist", icon: "hand-fist", accessibilityLabel: "Logo poing" },
  { value: "crosshairs", icon: "crosshairs", accessibilityLabel: "Logo cible" },
  { value: "bolt-lightning", icon: "bolt-lightning", accessibilityLabel: "Logo foudre" },
  { value: "brain", icon: "brain", accessibilityLabel: "Logo cerveau" },
  { value: "gem", icon: "gem", accessibilityLabel: "Logo diamant" },
  { value: "flask", icon: "flask", accessibilityLabel: "Logo fiole" },
  { value: "skull", icon: "skull", accessibilityLabel: "Logo crâne" },
];

/** Icône d'une séance, à partir de `workout.image`. Haltère si le logo manque ou est inconnu. */
export function getWorkoutLogoIcon(image?: string | null): IconName {
  return WORKOUT_LOGOS.find((logo) => logo.value === image)?.icon ?? "haltere";
}
