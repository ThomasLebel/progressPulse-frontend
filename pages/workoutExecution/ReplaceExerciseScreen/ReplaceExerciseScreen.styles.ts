import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  header: {
    gap: SPACING.s12,
    paddingHorizontal: SPACING.s22,
    paddingBottom: SPACING.s12,
  },
  titles: {
    minHeight: SIZES.touch,
    marginBottom: 2,
    alignItems: "center",
  },
  title: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
    color: COLORS.textMuted,
  },
  listContent: {
    paddingTop: SPACING.s10,
    paddingHorizontal: SPACING.s22,
  },
  sectionTitle: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    marginBottom: SPACING.s8,
    color: COLORS.textMuted,
  },
  row: {
    marginBottom: SPACING.s8,
  },
  sectionEnd: {
    height: SPACING.s10,
  },
});
