import { StyleSheet } from "react-native";
import { SPACING } from "../../../constants/theme";

export const styles = StyleSheet.create({
  tiles: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.s10,
  },
  /** Deux colonnes égales, espace entre elles déduit. */
  tile: {
    flexGrow: 1,
    flexBasis: "40%",
  },
});
