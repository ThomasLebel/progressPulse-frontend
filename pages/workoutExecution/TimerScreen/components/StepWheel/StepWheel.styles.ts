import { StyleSheet } from "react-native";

import { COLORS } from "../../../../../constants/theme";

export const CROWN_SIZE = 260;
const RING_SIZE = 80;

export const styles = StyleSheet.create({
  layer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: "hidden",
  },

  content: {
    flex: 1,
  },

  scrim: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: COLORS.background,
    opacity: 0.9,
  },

  crown: {
    position: "absolute",
    width: CROWN_SIZE,
    height: CROWN_SIZE,
    justifyContent: "center",
    alignItems: "center",
  },

  ring: {
    position: "absolute",
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    alignItems: "center",
  },

  /* Repère fixe au sommet : il désigne le pas visé. */
  marker: {
    position: "absolute",
    top: -4,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },

  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  number: {
    position: "absolute",
    width: 100,
    textAlign: "center",
    fontSize: 32,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  numberAimed: {
    color: COLORS.accent,
  },
});
