import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
  },
  completed: {
    opacity: 0.72,
  },
  chosen: {
    borderColor: COLORS.accentBorderStrong,
  },
  unavailable: {
    opacity: 0.55,
  },
  main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
    padding: SPACING.s8,
  },
  /** L'indicateur touche le bouton de droite, ou le bord de la carte. */
  mainWithAction: {
    paddingRight: 0,
  },
  image: {
    width: SIZES.thumb,
    height: SIZES.thumb,
    borderRadius: RADIUS.thumb,
    backgroundColor: COLORS.photo,
  },
  texts: {
    flex: 1,
  },
  name: {
    ...TYPOGRAPHY.groupTitle,
    marginBottom: 3,
    color: COLORS.text,
  },
  detailLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  detail: {
    ...TYPOGRAPHY.caption,
    flexShrink: 1,
    color: COLORS.textMuted,
  },
  started: {
    flexDirection: "row",
    alignItems: "center",
  },
  progress: {
    ...TYPOGRAPHY.groupTitle,
    minWidth: SIZES.touch,
    paddingHorizontal: SPACING.s4,
    textAlign: "center",
    color: COLORS.accent,
  },
  play: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accentSoft,
  },
  playCurrent: {
    backgroundColor: COLORS.accent,
  },
  indicator: {
    width: 36,
    alignItems: "center",
  },
  sideButton: {
    width: SIZES.touch,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
});
