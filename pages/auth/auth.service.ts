const EMAIL_REGEX =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const REQUEST_TIMEOUT_MS = 20_000;

export const NETWORK_ERROR = "Pas de réseau. Vérifie ta connexion et réessaie.";
export const UNKNOWN_ERROR = "Une erreur est survenue. Réessaie.";

/** Message par champ. Un champ valide est absent ou `undefined`. */
export type FieldErrors<Name extends string> = Partial<Record<Name, string>>;

export function getEmailError(email: string): string | undefined {
  if (!email) return "Saisis ton email.";
  if (!EMAIL_REGEX.test(email)) return "Cette adresse n’est pas valide.";
}

export function hasErrors(errors: FieldErrors<string>): boolean {
  return Object.values(errors).some(Boolean);
}

/** Échoue si la réponse tarde : Android attendrait sans fin. */
export function withTimeout<T>(request: Promise<T>): Promise<T> {
  let timeout: ReturnType<typeof setTimeout>;
  const expiration = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => reject(new Error("Délai dépassé")), REQUEST_TIMEOUT_MS);
  });
  return Promise.race([request, expiration]).finally(() => clearTimeout(timeout));
}
