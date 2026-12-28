import { StyleSheet } from "react-native";
import { COLORS, SPACING, TABULAR_NUMS, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  ring: {
    alignItems: "center",
    justifyContent: "center",
  },
  svg: {
    position: "absolute",
    transform: [{ rotate: "-90deg" }],
  },
  time: {
    ...TYPOGRAPHY.timer,
    ...TABULAR_NUMS,
    paddingHorizontal: SPACING.s16,
    color: COLORS.text,
  },
});
