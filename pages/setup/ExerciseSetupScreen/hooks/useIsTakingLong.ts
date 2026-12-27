import { useEffect, useState } from "react";

const LONG_WAIT_MS = 12_000;

/** Passe à `true` quand la préparation dure, pour ne jamais enfermer l'utilisateur. */
export function useIsTakingLong() {
  const [isTakingLong, setIsTakingLong] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsTakingLong(true), LONG_WAIT_MS);
    return () => clearTimeout(timeout);
  }, []);

  return isTakingLong;
}
