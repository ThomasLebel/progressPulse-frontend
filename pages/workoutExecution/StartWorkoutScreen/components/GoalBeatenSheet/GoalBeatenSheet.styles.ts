import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.s12,
    paddingVertical: SPACING.s10,
    paddingHorizontal: SPACING.s16,
  },
  texts: {
    flexShrink: 1,
  },
  label: {
    ...TYPOGRAPHY.rowLabel,
    color: COLORS.text,
  },
  goal: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
    color: COLORS.textMuted,
  },
  done: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.text,
  },
  question: {
    ...TYPOGRAPHY.body,
    marginTop: SPACING.s14,
    color: COLORS.textMuted,
  },
  alert: {
    marginTop: SPACING.s14,
  },
  confirm: {
    flex: 1,
  },
});
