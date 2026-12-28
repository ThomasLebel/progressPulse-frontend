import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    gap: SPACING.s10,
  },
  chart: {
    gap: SPACING.s14,
    padding: SPACING.s16,
  },
  chartTitle: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
});
