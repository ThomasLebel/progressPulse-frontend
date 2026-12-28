import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s14,
    paddingHorizontal: SPACING.s16,
  },
  icon: {
    width: 22,
    alignItems: "center",
  },
  texts: {
    flex: 1,
  },
  caption: {
    ...TYPOGRAPHY.caption,
    marginBottom: 2,
    color: COLORS.textMuted,
  },
  text: {
    ...TYPOGRAPHY.rowLabel,
    color: COLORS.text,
  },
});
