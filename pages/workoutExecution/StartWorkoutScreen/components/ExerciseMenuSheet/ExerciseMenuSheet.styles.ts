import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  action: {
    height: SIZES.touch,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s14,
    // Zone tactile plus haute que l'espace prévu entre le titre et le bouton.
    marginVertical: -6,
  },
  label: {
    ...TYPOGRAPHY.sectionTitle,
    fontFamily: FONTS.medium,
    color: COLORS.text,
  },
  cancel: {
    flex: 1,
  },
});
