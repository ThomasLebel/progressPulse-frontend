import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    gap: SPACING.s10,
    padding: SPACING.s16,
  },
  top: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "baseline",
    justifyContent: "space-between",
    columnGap: SPACING.s8,
  },
  title: {
    ...TYPOGRAPHY.groupTitle,
    color: COLORS.text,
  },
});
