import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SIZES, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  button: {
    width: SIZES.touch,
    height: SIZES.touch,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceControl,
  },
  large: {
    width: SIZES.stepper,
    height: SIZES.stepper,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    ...TYPOGRAPHY.actionLabel,
    color: COLORS.text,
  },
});
