import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: SPACING.s10,
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.s22,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.s12,
    // S'ajoute à l'écart de 10 px entre les blocs.
    marginBottom: SPACING.s8,
  },
  headerWithPeriod: {
    minHeight: SIZES.touch,
    marginBottom: SPACING.s4,
  },
  texts: {
    flex: 1,
    gap: 6,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
});
