import { StyleSheet } from "react-native";
import { SPACING } from "../../constants/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    width: 56,
    height: 56,
    flexShrink: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  stars: {
    flexDirection: "row",
    gap: 3,
    paddingVertical: SPACING.s4,
  },
});
