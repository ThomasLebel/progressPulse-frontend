import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    ...TYPOGRAPHY.groupTitle,
    flexShrink: 1,
    color: COLORS.text,
  },
  pager: {
    flexDirection: "row",
    alignItems: "center",
    // Aligne la flèche, et non sa zone tactile, sur le bord de la carte.
    marginRight: -SPACING.s12,
  },
  date: {
    ...TYPOGRAPHY.caption,
    fontFamily: FONTS.medium,
    minWidth: 52,
    textAlign: "center",
    color: COLORS.textMuted,
  },
  button: {
    width: SIZES.touch,
    height: SIZES.touch,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.3,
  },
  // Va d'un bord à l'autre de l'écran : la carte n'est pas coupée pendant le glissement.
  pages: {
    marginHorizontal: -SPACING.s22,
  },
  pagesContent: {
    alignItems: "flex-start",
  },
  page: {
    paddingHorizontal: SPACING.s22,
  },
});
