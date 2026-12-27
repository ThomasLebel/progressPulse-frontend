/** Explique l'échec : réseau coupé, ou seulement quelques images introuvables. */
export function getFailureMessage(done: number, total: number): string {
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
  return "Le téléchargement n'est pas terminé. Vérifie ta connexion puis réessaie : il reprendra où il s'est arrêté.";
}
