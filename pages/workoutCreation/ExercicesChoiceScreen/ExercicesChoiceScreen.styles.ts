import { StyleSheet } from "react-native";
import { SPACING } from "../../../constants/theme";

export const styles = StyleSheet.create({
  list: {
    gap: SPACING.s8,
  },
  loader: {
    alignItems: "center",
    paddingTop: SPACING.s34,
  },
  retry: {
    alignSelf: "center",
    marginTop: SPACING.s16,
  },
});
