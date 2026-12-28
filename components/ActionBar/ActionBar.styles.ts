import { StyleSheet } from "react-native";
import { SIZES, SPACING } from "../../constants/theme";

export const styles = StyleSheet.create({
  bar: {
    justifyContent: "space-between",
    paddingHorizontal: 6,
  },
  primary: {
    flexShrink: 1,
  },
  backOnly: {
    alignSelf: "flex-start",
    paddingHorizontal: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s10,
  },
  wide: {
    flex: 1,
  },
  round: {
    width: SIZES.bar,
  },
  /** Petit écran : sans texte, pour garder celui de l'action principale. */
  addNarrow: {
    width: SIZES.touch,
    height: SIZES.touch,
    alignItems: "center",
    justifyContent: "center",
  },
  roundButton: {
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
});
