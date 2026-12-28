import { StyleSheet } from "react-native";
import { COLORS, RADIUS } from "../../constants/theme";

export const styles = StyleSheet.create({
  badge: {
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.accentSoft,
  },
});
