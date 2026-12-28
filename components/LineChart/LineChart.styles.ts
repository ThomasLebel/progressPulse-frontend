import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TABULAR_NUMS, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  firstValue: {
    ...TYPOGRAPHY.caption,
    position: "absolute",
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
  },
  dates: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  date: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  touchArea: StyleSheet.absoluteFill,
  readout: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: SPACING.s8,
  },
  readoutValue: {
    ...TYPOGRAPHY.actionLabel,
    ...TABULAR_NUMS,
    color: COLORS.text,
  },
});
