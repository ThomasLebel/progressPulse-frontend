import { StyleSheet, ViewStyle } from "react-native";

import { COLORS } from "../../../../../constants/theme";
import { LAST_STEP_INDEX, toRadians } from "../../stepWheel.service";

const DOTS_RADIUS = 31;
const DOTS_ANGLE = 24;

/** Place un point du pas en arc au-dessus du bouton. */
export function getDotPosition(index: number): ViewStyle {
  const angle = toRadians((index - LAST_STEP_INDEX / 2) * DOTS_ANGLE);
  return {
    transform: [
      { translateX: DOTS_RADIUS * Math.sin(angle) },
      { translateY: -DOTS_RADIUS * Math.cos(angle) },
    ],
  };
}

export const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    backgroundColor: COLORS.cardBackground,
    borderColor: COLORS.accentBorder,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonPressed: {
    backgroundColor: COLORS.accentBorder,
  },

  dot: {
    position: "absolute",
    top: 21,
    left: 21,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.textSecondary,
    opacity: 0.6,
  },

  dotActive: {
    top: 20,
    left: 20,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
    opacity: 1,
  },
});
