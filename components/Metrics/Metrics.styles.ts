import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  metric: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: SPACING.s16,
  },
  metricNarrow: {
    paddingHorizontal: SPACING.s10,
  },
  divider: {
    borderLeftWidth: 1,
    borderLeftColor: COLORS.border,
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  value: {
    ...TYPOGRAPHY.value,
    marginTop: 3,
    color: COLORS.text,
  },
  tile: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: SPACING.s14,
  },
  stat: {
    ...TYPOGRAPHY.stat,
    color: COLORS.text,
  },
});
