import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING } from "../../constants/theme";

export const styles = StyleSheet.create({
  image: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.fieldSm,
    backgroundColor: COLORS.photo,
  },
  alert: {
    marginTop: SPACING.s14,
  },
});
