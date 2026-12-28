import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TABULAR_NUMS, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    paddingTop: SPACING.s14,
    paddingHorizontal: SPACING.s16,
    paddingBottom: SPACING.s4,
  },
  row: {
    flexDirection: "row",
    paddingVertical: SPACING.s10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  headerRow: {
    paddingTop: 0,
    paddingBottom: SPACING.s12,
    borderTopWidth: 0,
  },
  volumeRow: {
    borderTopColor: COLORS.borderStrong,
  },
  firstCell: {
    flex: 1,
  },
  cell: {
    flex: 2,
  },
  title: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
  date: {
    ...TYPOGRAPHY.caption,
    marginTop: 3,
    textAlign: "right",
    color: COLORS.textMuted,
  },
  label: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
  value: {
    ...TYPOGRAPHY.rowLabel,
    ...TABULAR_NUMS,
    textAlign: "right",
    color: COLORS.text,
  },
  volume: {
    fontFamily: FONTS.bold,
  },
  best: {
    color: COLORS.accent,
  },
  alignRight: {
    textAlign: "right",
  },
});
