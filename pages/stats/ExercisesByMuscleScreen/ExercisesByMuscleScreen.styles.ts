import { StyleSheet } from "react-native";
import { SPACING } from "../../../constants/theme";

export const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.s10,
  },
  tile: {
    flexBasis: "45%",
    flexGrow: 1,
  },
});
