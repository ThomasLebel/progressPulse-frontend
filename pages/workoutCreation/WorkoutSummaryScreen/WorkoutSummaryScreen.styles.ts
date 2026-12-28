import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  groups: {
    gap: SPACING.s16,
  },
  group: {
    gap: SPACING.s8,
  },
  groupTitle: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
});
