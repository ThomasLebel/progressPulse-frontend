/** Explique l'échec : réseau coupé, ou seulement quelques images introuvables. */
function getFailureMessage(done: number, total: number): string {
  if (total === 0) {
    return "Impossible de récupérer tes exercices. Vérifie ta connexion puis réessaie.";
  }
  const missing = total - done;
  if (missing === 1) {
    return "Il manque une seule image. Tu peux continuer sans elle, on la redemandera plus tard.";
  }
  if (missing <= total * 0.1) {
    return `Il manque ${missing} images. Tu peux continuer sans elles, on les redemandera plus tard.`;
  }
  return "Le téléchargement n’est pas terminé. Vérifie ta connexion puis réessaie : il reprendra où il s’est arrêté.";
}

interface SetupState {
  hasFailed: boolean;
  isTakingLong: boolean;
  done: number;
  total: number;
}

/** Message sous la barre d'avancement. */
export function getSetupMessage({ hasFailed, isTakingLong, done, total }: SetupState): string {
  if (hasFailed) return getFailureMessage(done, total);
  if (isTakingLong) {
    return "Ça prend un peu de temps. Tu peux commencer maintenant, le reste arrivera en arrière-plan.";
  }
  return "Garde l’app ouverte, c’est à faire une seule fois.";
}
