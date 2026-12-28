import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  list: {
    gap: SPACING.s16,
  },
  step: {
    flexDirection: "row",
    gap: SPACING.s14,
  },
  badge: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accentSoft,
  },
  number: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.accent,
  },
  text: {
    ...TYPOGRAPHY.body,
    flex: 1,
    paddingTop: 3,
    color: COLORS.text,
  },
});
