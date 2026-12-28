import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

const GRID_GAP = SPACING.s12;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.s22,
  },
  greeting: {
    ...TYPOGRAPHY.greeting,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.label,
    marginTop: 3,
    color: COLORS.accent,
  },
  currentSession: {
    marginTop: SPACING.s22,
  },
  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    marginTop: 24,
    marginBottom: SPACING.s10,
    color: COLORS.text,
  },
  // L'écart entre les cartes est réparti autour de chacune : deux colonnes égales, même incomplètes.
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    margin: -GRID_GAP / 2,
  },
  cell: {
    width: "50%",
    padding: GRID_GAP / 2,
  },
  empty: {
    marginTop: 28,
    gap: SPACING.s14,
  },
});
