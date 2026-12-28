import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.s22,
  },
  header: {
    alignItems: "center",
    gap: SPACING.s12,
    marginBottom: 30,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    textAlign: "center",
    color: COLORS.text,
  },
  workoutName: {
    ...TYPOGRAPHY.label,
    textAlign: "center",
    color: COLORS.textMuted,
  },
  card: {
    gap: SPACING.s8,
    marginBottom: 20,
    paddingTop: 18,
    paddingBottom: SPACING.s12,
    paddingHorizontal: SPACING.s16,
  },
  question: {
    ...TYPOGRAPHY.groupTitle,
    textAlign: "center",
    color: COLORS.text,
  },
  error: {
    marginTop: SPACING.s14,
  },
});
