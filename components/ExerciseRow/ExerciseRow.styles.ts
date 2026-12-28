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
  detail: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  progress: {
    ...TYPOGRAPHY.groupTitle,
    paddingHorizontal: SPACING.s8,
    color: COLORS.accent,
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
