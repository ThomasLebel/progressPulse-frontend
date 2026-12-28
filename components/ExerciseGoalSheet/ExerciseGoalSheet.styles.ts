import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  image: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.fieldSm,
    backgroundColor: COLORS.photo,
  },
  set: {
    marginTop: SPACING.s8,
  },
  setTitle: {
    ...TYPOGRAPHY.groupTitle,
    marginBottom: SPACING.s8,
    color: COLORS.text,
  },
  alert: {
    marginTop: SPACING.s14,
  },
});
