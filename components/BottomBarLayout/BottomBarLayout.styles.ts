import { StyleSheet } from "react-native";
import { SPACING } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bar: {
    position: "absolute",
    left: SPACING.s22,
    right: SPACING.s22,
  },
});
