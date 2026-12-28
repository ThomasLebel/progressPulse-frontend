import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: SPACING.s26,
    gap: SPACING.s8,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    color: COLORS.text,
  },
  description: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
  fields: {
    marginTop: SPACING.s14,
    gap: SPACING.s14,
  },
  done: {
    marginTop: SPACING.s34 + SPACING.s10,
    alignItems: "center",
    gap: SPACING.s14,
  },
  centered: {
    textAlign: "center",
  },
});
