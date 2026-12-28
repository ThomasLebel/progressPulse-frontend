import { useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { COLORS } from "../../../../../constants/theme";
import { useReduceMotion } from "../../../../../utils/useReduceMotion";

const CONFETTI_COLORS = [COLORS.accent, COLORS.accentDim, COLORS.text, COLORS.textMuted];
/** Laisse le temps de savoir si les animations sont réduites, confettis encore hors de l'écran. */
const START_DELAY = 400;

/** Tombent une fois, puis disparaissent. Aucun si le téléphone réduit les animations. */
export default function Confetti() {
  const { width } = useWindowDimensions();
  const isMotionReduced = useReduceMotion();
  const [isOver, setIsOver] = useState(false);

  if (isMotionReduced || isOver) return null;

  return (
    <View style={styles.container} pointerEvents="none" aria-hidden>
      <ConfettiCannon
        count={50}
        origin={{ x: width / 2, y: -20 }}
        colors={CONFETTI_COLORS}
        autoStartDelay={START_DELAY}
        fallSpeed={2000}
        fadeOut
        onAnimationEnd={() => setIsOver(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden",
  },
});
