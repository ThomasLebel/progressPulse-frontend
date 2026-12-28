import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.s12,
    paddingVertical: 11,
    paddingHorizontal: SPACING.s16,
  },
  muted: {
    ...TYPOGRAPHY.label,
    flexShrink: 1,
    color: COLORS.textMuted,
  },
  strong: {
    ...TYPOGRAPHY.actionLabel,
    flexShrink: 1,
    color: COLORS.text,
  },
});
