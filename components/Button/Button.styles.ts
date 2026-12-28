import { StyleSheet } from "react-native";
import { COLORS, FONTS, RADIUS, SIZES, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 20,
    borderRadius: RADIUS.pill,
  },
  disabled: {
    opacity: 0.5,
  },

  // Hauteurs
  card: { height: SIZES.touch },
  bar: { height: SIZES.buttonBar },
  sheet: { height: SIZES.buttonSheet },

  // Rôles
  primary: {
    justifyContent: "space-between",
    gap: 12,
    paddingLeft: 18,
    paddingRight: 8,
    backgroundColor: COLORS.surfaceStrong,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
  },
  secondary: { backgroundColor: COLORS.surfaceStrong },
  soft: { backgroundColor: COLORS.surfaceStrong },
  plain: { paddingHorizontal: 14 },
  link: { paddingHorizontal: 0 },
  primaryInBar: { gap: 10, paddingLeft: 16 },
  plainInBar: { paddingHorizontal: 10 },

  label: {
    ...TYPOGRAPHY.groupTitle,
    flexShrink: 1,
    color: COLORS.text,
  },
  linkLabel: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
  chip: {
    width: 28,
    height: 28,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accent,
  },
  chipDanger: {
    backgroundColor: COLORS.danger,
  },
});
