import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s10,
    paddingVertical: SPACING.s14,
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    borderRadius: RADIUS.field,
  },
  text: {
    ...TYPOGRAPHY.label,
    flex: 1,
    fontFamily: FONTS.medium,
    color: COLORS.text,
  },
});
