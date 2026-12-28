import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  list: {
    gap: SPACING.s12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
  },
  label: {
    ...TYPOGRAPHY.caption,
    width: 32,
    color: COLORS.textMuted,
  },
  bar: {
    flex: 1,
  },
  value: {
    ...TYPOGRAPHY.actionLabel,
    textAlign: "right",
    color: COLORS.text,
  },
});
