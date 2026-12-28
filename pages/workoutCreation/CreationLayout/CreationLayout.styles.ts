import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.s22,
  },
  contentCentered: {
    paddingTop: SPACING.s8,
  },
  header: {
    gap: SPACING.s4,
    marginBottom: SPACING.s22,
  },
  headerCentered: {
    minHeight: SIZES.touch,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    color: COLORS.text,
  },
  titleCentered: {
    ...TYPOGRAPHY.screenTitle,
    textAlign: "center",
  },
  subtitle: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
  subtitleCentered: {
    ...TYPOGRAPHY.caption,
    textAlign: "center",
  },
});
