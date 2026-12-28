/** Refus du serveur écrits en anglais, traduits pour l'utilisateur. */
const TRANSLATIONS: Record<string, string> = {
  "User not found or wrong password": "Email ou mot de passe incorrect.",
  "User not found with this email": "Aucun compte n’utilise cet email.",
  "L'email n'a pas pu être envoyé": "L’email n’a pas pu être envoyé. Réessaie.",
  "Username already used": "Ce nom d’utilisateur est déjà pris.",
  "Email already used": "Cet email est déjà utilisé.",
  "Password invalid": "Mot de passe incorrect.",
  "Password has not changed": "Choisis un mot de passe différent de l’actuel.",
  "Username has not changed": "Choisis un nom différent de l’actuel.",
};

const UNKNOWN_ERROR = "Une erreur est survenue. Réessaie.";

/** Messages que le serveur écrit déjà pour l'utilisateur, à afficher tels quels. */
const READABLE_ERROR = /^Trop d.essais/;

/** Message à afficher quand le serveur refuse une demande. */
export function getServerErrorMessage(error?: string): string {
  if (!error) return UNKNOWN_ERROR;
  return TRANSLATIONS[error] ?? (READABLE_ERROR.test(error) ? error : UNKNOWN_ERROR);
}
