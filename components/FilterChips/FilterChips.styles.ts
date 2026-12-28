import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
    marginHorizontal: -SPACING.s22,
  },
  content: {
    gap: SPACING.s8,
    paddingHorizontal: SPACING.s22,
  },
  chip: {
    height: SIZES.touch,
    justifyContent: "center",
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
  },
  chipSelected: {
    backgroundColor: COLORS.accentSoft,
    borderColor: COLORS.accentBorderStrong,
  },
  label: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  labelSelected: {
    color: COLORS.accent,
  },
});
