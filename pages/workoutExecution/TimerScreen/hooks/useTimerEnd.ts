import { useEffect, useRef } from "react";

const CHECK_INTERVAL = 250;

/**
 * Appelle `onEnd` une fois l'heure de fin passée. Au retour de l'arrière-plan, la vérification
 * reprend d'elle-même et compare à l'heure réelle.
 */
export function useTimerEnd(endsAt: number | null, onEnd: () => void) {
  const latestOnEnd = useRef(onEnd);
  useEffect(() => {
    latestOnEnd.current = onEnd;
  });

  useEffect(() => {
    if (endsAt === null) return;
    const interval = setInterval(() => {
      if (Date.now() < endsAt) return;
      clearInterval(interval);
      latestOnEnd.current();
    }, CHECK_INTERVAL);
    return () => clearInterval(interval);
  }, [endsAt]);
}
