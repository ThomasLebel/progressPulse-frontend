import { StyleSheet } from "react-native";
import { COLORS, RADIUS } from "../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
  },
  current: {
    borderColor: COLORS.accentBorderActive,
  },
});
