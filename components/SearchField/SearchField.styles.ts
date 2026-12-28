import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    height: SIZES.field,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADIUS.field,
  },
  input: {
    flex: 1,
    // Sans largeur minimale, le champ déborde de la carte sur le web.
    minWidth: 0,
    height: "100%",
    padding: 0,
    color: COLORS.text,
    fontFamily: FONTS.medium,
    fontSize: TYPOGRAPHY.sectionTitle.fontSize,
  },
});
