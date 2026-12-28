import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  tiles: {
    flexDirection: "row",
    gap: SPACING.s10,
  },
  message: {
    ...TYPOGRAPHY.label,
    paddingVertical: SPACING.s16,
    textAlign: "center",
    color: COLORS.textMuted,
  },
});
