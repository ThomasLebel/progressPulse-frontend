import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    padding: SPACING.s16,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  caption: {
    ...TYPOGRAPHY.caption,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  count: {
    ...TYPOGRAPHY.caption,
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
  name: {
    ...TYPOGRAPHY.heroTitle,
    marginTop: 5,
    marginBottom: SPACING.s14,
    color: COLORS.text,
  },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  segments: {
    flex: 1,
    flexDirection: "row",
    gap: 4,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.track,
  },
  segmentDone: {
    backgroundColor: COLORS.accent,
  },
});
