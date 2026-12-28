import { StyleSheet } from "react-native";
import { SPACING } from "../../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.s22,
  },
  illustration: {
    width: "100%",
  },
  small: { height: 150 },
  medium: { height: 180 },
  large: { height: 200 },
  footer: {
    marginTop: "auto",
    paddingTop: SPACING.s22,
    gap: SPACING.s14,
  },
});
