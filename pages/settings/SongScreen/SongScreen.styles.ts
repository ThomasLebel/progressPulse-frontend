import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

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
  text: {
    ...TYPOGRAPHY.label,
    marginTop: 6,
    marginBottom: SPACING.s22,
    color: COLORS.textMuted,
  },
});
