import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  error: {
    paddingHorizontal: SPACING.s22,
    paddingBottom: SPACING.s12,
  },
  content: {
    gap: 18,
    paddingTop: SPACING.s10,
    paddingHorizontal: SPACING.s22,
  },
  group: {
    gap: SPACING.s8,
  },
  groupTitle: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  loading: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.scrim,
  },
});
