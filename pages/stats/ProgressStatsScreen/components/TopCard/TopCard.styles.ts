import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    paddingTop: SPACING.s14,
    paddingHorizontal: SPACING.s14,
    paddingBottom: SPACING.s4,
  },
  title: {
    ...TYPOGRAPHY.groupTitle,
    marginBottom: SPACING.s8,
    color: COLORS.text,
  },
  items: {
    flexGrow: 1,
  },
  item: {
    minHeight: SIZES.touch,
    justifyContent: "center",
    paddingVertical: SPACING.s4,
  },
  name: {
    ...TYPOGRAPHY.label,
    fontFamily: FONTS.medium,
    color: COLORS.text,
  },
  count: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  countFirst: {
    color: COLORS.accent,
  },
  empty: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  seeAll: {
    alignSelf: "flex-start",
  },
});
