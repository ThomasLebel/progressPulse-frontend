import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  tile: {
    height: 84,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.s8,
    paddingLeft: SPACING.s14,
    paddingRight: SPACING.s8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
  },
  name: {
    ...TYPOGRAPHY.groupTitle,
    flex: 1,
    color: COLORS.text,
  },
  image: {
    width: 52,
    height: 52,
  },
});
