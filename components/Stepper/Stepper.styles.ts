import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SIZES, SPACING, TABULAR_NUMS, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  // Petite taille
  row: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: SPACING.s16,
    paddingRight: SPACING.s10,
  },
  texts: {
    flex: 1,
  },
  label: {
    ...TYPOGRAPHY.rowLabel,
    color: COLORS.text,
  },
  hint: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
    color: COLORS.textMuted,
  },
  control: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s8,
  },
  input: {
    ...TABULAR_NUMS,
    width: 64,
    height: 40,
    padding: 0,
    textAlign: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADIUS.thumb,
    color: COLORS.text,
    // Sans lineHeight : iOS décale le texte d'un champ qui en a un.
    fontFamily: FONTS.semiBold,
    fontSize: TYPOGRAPHY.valueSm.fontSize,
  },

  // Grande taille
  large: {
    alignItems: "center",
  },
  labelLarge: {
    ...TYPOGRAPHY.label,
    marginBottom: SPACING.s8,
    color: COLORS.textMuted,
  },
  /** Les points du pas dépassent au-dessus des boutons. */
  labelAboveDots: {
    marginBottom: SPACING.s14,
  },
  hintLarge: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.s8,
    color: COLORS.textMuted,
  },
  controlLarge: {
    gap: 20,
  },
  inputLarge: {
    width: 108,
    height: SIZES.stepper,
    borderRadius: RADIUS.fieldSm,
    fontSize: TYPOGRAPHY.valueLg.fontSize,
  },
});
