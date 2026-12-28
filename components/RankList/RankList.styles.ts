import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: SPACING.s10,
    paddingVertical: SPACING.s12,
    paddingHorizontal: SPACING.s16,
  },
  rank: {
    ...TYPOGRAPHY.groupTitle,
    minWidth: 22,
    color: COLORS.textMuted,
  },
  rankFirst: {
    color: COLORS.accent,
  },
  main: {
    flex: 1,
    gap: SPACING.s8,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s10,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
  detail: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  count: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
});
