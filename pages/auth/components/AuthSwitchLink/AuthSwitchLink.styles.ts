import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    columnGap: SPACING.s4,
  },
  question: {
    ...TYPOGRAPHY.label,
    color: COLORS.textMuted,
  },
});
