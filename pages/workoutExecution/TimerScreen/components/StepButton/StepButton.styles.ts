import { StyleSheet, ViewStyle } from "react-native";
import { COLORS, RADIUS, SIZES } from "../../../../../constants/theme";
import { LAST_STEP_INDEX, toRadians } from "../../stepWheel.service";

const DOTS_RADIUS = 34;
const DOTS_ANGLE = 23.4;
const DOT_SIZE = 4;
const ACTIVE_DOT_SIZE = 6;

/** Centre du bouton, à l'intérieur de son contour de 1 px. */
const CENTER = SIZES.stepper / 2 - 1;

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
    width: SIZES.stepper,
    height: SIZES.stepper,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  pressed: {
    backgroundColor: COLORS.track,
  },
  disabled: {
    opacity: 0.5,
  },
  dot: {
    position: "absolute",
    top: CENTER - DOT_SIZE / 2,
    left: CENTER - DOT_SIZE / 2,
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: COLORS.textMuted,
    opacity: 0.6,
  },
  dotActive: {
    top: CENTER - ACTIVE_DOT_SIZE / 2,
    left: CENTER - ACTIVE_DOT_SIZE / 2,
    width: ACTIVE_DOT_SIZE,
    height: ACTIVE_DOT_SIZE,
    borderRadius: ACTIVE_DOT_SIZE / 2,
    backgroundColor: COLORS.accent,
    opacity: 1,
  },
});
