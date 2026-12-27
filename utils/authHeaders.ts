/** En-têtes d'une requête JSON faite au nom de l'utilisateur connecté. */
export function authHeaders(token: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}
