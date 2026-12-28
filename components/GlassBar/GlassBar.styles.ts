import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SIZES } from "../../constants/theme";

export const styles = StyleSheet.create({
  bar: {
    height: SIZES.bar,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADIUS.pill,
  },
  background: StyleSheet.absoluteFill,
  fallback: {
    backgroundColor: COLORS.barFallback,
  },
  surface: {
    backgroundColor: COLORS.surfaceStrong,
  },
});
