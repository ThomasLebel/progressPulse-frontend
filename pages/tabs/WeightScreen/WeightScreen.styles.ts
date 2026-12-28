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
    marginBottom: 18,
    color: COLORS.text,
  },
  progress: {
    paddingTop: 4,
    paddingHorizontal: SPACING.s16,
    paddingBottom: SPACING.s16,
  },
  progressTexts: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.s8,
  },
  targetDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  percent: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.text,
  },
  actions: {
    flexDirection: "row",
    gap: SPACING.s10,
    marginTop: SPACING.s12,
  },
  targetButton: {
    flex: 1,
  },
  /** Petit écran : la place va à « Ajouter mon poids ». */
  targetButtonNarrow: {
    paddingHorizontal: SPACING.s12,
  },
  addButton: {
    flex: 2,
  },
  section: {
    marginTop: 24,
    gap: SPACING.s10,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.text,
  },
  chart: {
    padding: SPACING.s16,
  },

  // Popups
  dateField: {
    marginTop: SPACING.s14,
  },
  alert: {
    marginTop: SPACING.s14,
  },
  datePicker: {
    backgroundColor: COLORS.sheet,
  },
});
