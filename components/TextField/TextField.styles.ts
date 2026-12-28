import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  label: {
    ...TYPOGRAPHY.label,
    marginBottom: SPACING.s8,
    color: COLORS.textMuted,
  },
  input: {
    height: SIZES.field,
    paddingHorizontal: SPACING.s16,
    paddingVertical: 0,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADIUS.field,
    color: COLORS.text,
    fontFamily: FONTS.medium,
    // Sans lineHeight : iOS décale le texte d'un champ qui en a un.
    fontSize: TYPOGRAPHY.sectionTitle.fontSize,
  },
  multiline: {
    height: 168,
    paddingVertical: SPACING.s14,
    fontFamily: FONTS.regular,
    textAlignVertical: "top",
  },
  focused: {
    borderColor: COLORS.accentBorderStrong,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: SPACING.s8,
  },
  errorText: {
    ...TYPOGRAPHY.label,
    flex: 1,
    color: COLORS.danger,
  },
});
