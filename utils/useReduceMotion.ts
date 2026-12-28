import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/** Vrai si le téléphone demande de réduire les animations. */
export function useReduceMotion(): boolean {
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setIsReduced);
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setIsReduced);
    return () => subscription.remove();
  }, []);

  return isReduced;
}
