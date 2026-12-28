import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  button: {
    minHeight: SIZES.touch,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingLeft: SPACING.s12,
  },
  label: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
});
