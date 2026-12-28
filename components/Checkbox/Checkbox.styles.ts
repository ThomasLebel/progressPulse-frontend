import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    minHeight: SIZES.touch,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
  },
  box: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
  },
  boxChecked: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
  label: {
    ...TYPOGRAPHY.label,
    flex: 1,
    fontFamily: FONTS.medium,
    color: COLORS.text,
  },
});
