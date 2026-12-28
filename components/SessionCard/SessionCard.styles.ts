import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  // flexGrow : deux cartes côte à côte gardent la même hauteur.
  card: {
    flexGrow: 1,
    padding: SPACING.s14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  play: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accentSoft,
  },
  name: {
    ...TYPOGRAPHY.sectionTitle,
    marginTop: 20,
    marginBottom: 5,
    color: COLORS.text,
  },
  detail: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  lastDetail: {
    marginTop: 2,
  },
  add: {
    flexGrow: 1,
    minHeight: 124,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.s8,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.borderDashed,
    borderRadius: RADIUS.card,
  },
  addLabel: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.text,
  },
});
