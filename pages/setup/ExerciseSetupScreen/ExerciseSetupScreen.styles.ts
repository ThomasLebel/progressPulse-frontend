import { StyleSheet } from "react-native";
import {
  COLORS,
  RADIUS,
  SIZES,
  SPACING,
  TABULAR_NUMS,
  TYPOGRAPHY,
} from "../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.bgTop,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.s22,
  },
  // Même part de vide en haut et en bas : le contenu reste centré.
  top: {
    flexGrow: 1,
    flexBasis: 0,
  },
  // Hauteur réservée : le contenu ne saute pas quand les boutons apparaissent.
  actions: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 2 * SIZES.buttonSheet + SPACING.s10 + SPACING.s22,
    justifyContent: "flex-end",
    gap: SPACING.s10,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: SPACING.s4,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.sheet,
    marginBottom: SPACING.s26,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    textAlign: "center",
    color: COLORS.text,
  },
  description: {
    ...TYPOGRAPHY.body,
    marginTop: SPACING.s10,
    textAlign: "center",
    color: COLORS.textMuted,
  },
  progress: {
    alignSelf: "stretch",
    marginTop: SPACING.s34,
    gap: SPACING.s12,
  },
  progressText: {
    ...TYPOGRAPHY.sectionTitle,
    ...TABULAR_NUMS,
    textAlign: "center",
    color: COLORS.text,
  },
  loader: {
    marginTop: SPACING.s22,
  },
  message: {
    ...TYPOGRAPHY.body,
    fontSize: TYPOGRAPHY.label.fontSize,
    marginTop: SPACING.s22,
    textAlign: "center",
    color: COLORS.textMuted,
  },
});
