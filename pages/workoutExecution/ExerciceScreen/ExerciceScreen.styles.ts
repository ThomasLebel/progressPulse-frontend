import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  content: {
    paddingTop: SPACING.s14,
    paddingHorizontal: SPACING.s22,
  },
  title: {
    ...TYPOGRAPHY.heroTitle,
    color: COLORS.text,
  },
  subtitleRow: {
    minHeight: SIZES.touch,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  muscleGroup: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
  metrics: {
    marginTop: SPACING.s4,
    marginBottom: SPACING.s12,
  },
});
