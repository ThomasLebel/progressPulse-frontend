import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SIZES, SPACING } from "../../constants/theme";

export const styles = StyleSheet.create({
  grid: {
    gap: SPACING.s8,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.s8,
  },
  empty: {
    flex: 1,
  },
  logo: {
    flex: 1,
    height: SIZES.field,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.field,
  },
  logoSelected: {
    backgroundColor: COLORS.accentSoft,
    borderColor: COLORS.accentBorderStrong,
  },
});
