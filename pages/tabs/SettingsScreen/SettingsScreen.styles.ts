import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.s22,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    color: COLORS.text,
  },
  groupTitle: {
    ...TYPOGRAPHY.label,
    marginTop: SPACING.s22,
    marginBottom: SPACING.s8,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  logout: {
    marginTop: SPACING.s22,
  },

  // Popup
  fields: {
    gap: SPACING.s14,
  },
});
