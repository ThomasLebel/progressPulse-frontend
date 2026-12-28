import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  title: {
    ...TYPOGRAPHY.groupTitle,
    marginBottom: SPACING.s8,
    color: COLORS.text,
  },
  proposal: {
    marginTop: SPACING.s16,
  },
  alert: {
    marginTop: SPACING.s14,
  },
  confirm: {
    flex: 1,
  },
});
