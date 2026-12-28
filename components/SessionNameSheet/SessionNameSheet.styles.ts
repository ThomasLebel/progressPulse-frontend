import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  logoLabel: {
    ...TYPOGRAPHY.label,
    marginTop: 18,
    marginBottom: SPACING.s8,
    color: COLORS.textMuted,
  },
  alert: {
    marginTop: SPACING.s14,
  },
});
