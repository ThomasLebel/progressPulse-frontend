import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: SPACING.s8,
  },
  set: {
    width: "25%",
  },
  label: {
    ...TYPOGRAPHY.caption,
    marginBottom: 2,
    color: COLORS.textMuted,
  },
  value: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.text,
  },
});
