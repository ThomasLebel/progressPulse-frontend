import { StyleSheet } from "react-native";
import { COLORS, RADIUS } from "../../constants/theme";

export const styles = StyleSheet.create({
  track: {
    height: 8,
    overflow: "hidden",
    borderRadius: RADIUS.bar,
    backgroundColor: COLORS.track,
  },
  thin: {
    height: 4,
  },
  fill: {
    height: "100%",
    borderRadius: RADIUS.bar,
    backgroundColor: COLORS.accent,
  },
  dim: {
    backgroundColor: COLORS.accentDim,
  },
});
