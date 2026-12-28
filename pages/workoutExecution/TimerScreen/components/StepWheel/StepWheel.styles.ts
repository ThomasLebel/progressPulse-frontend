import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SIZES, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const CROWN_SIZE = 260;
const RING_SIZE = 84;

/** Du centre du bouton au texte d'aide. */
export const HINT_DISTANCE = 176;

export const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    backgroundColor: COLORS.scrimDial,
  },
  hint: {
    ...TYPOGRAPHY.groupTitle,
    position: "absolute",
    left: SPACING.s22,
    right: SPACING.s22,
    textAlign: "center",
    color: COLORS.text,
  },
  crown: {
    position: "absolute",
    width: CROWN_SIZE,
    height: CROWN_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.accentBorderActive,
  },
  button: {
    width: SIZES.stepper,
    height: SIZES.stepper,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accent,
  },
  number: {
    ...TYPOGRAPHY.stat,
    position: "absolute",
    width: 100,
    textAlign: "center",
    color: COLORS.text,
  },
  numberAimed: {
    color: COLORS.accent,
  },
});
