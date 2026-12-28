import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  header: {
    minHeight: SIZES.touch + SPACING.s16 * 2,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
    padding: SPACING.s16,
  },
  summary: {
    flex: 1,
  },
  date: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
  details: {
    gap: SPACING.s16,
    marginTop: -SPACING.s8,
    paddingHorizontal: SPACING.s16,
    paddingBottom: SPACING.s16,
  },
  muted: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
  exercise: {
    gap: SPACING.s8,
  },
  exerciseName: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.text,
  },
  cardioSet: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: SPACING.s8,
  },
  cardioLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  cardioValue: {
    ...TYPOGRAPHY.actionLabel,
    flexShrink: 1,
    color: COLORS.text,
  },
});
