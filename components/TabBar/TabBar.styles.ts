import { StyleSheet } from "react-native";
import { COLORS, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  position: {
    position: "absolute",
    left: 40,
    right: 40,
    alignItems: "center",
  },
  bar: {
    width: "100%",
    maxWidth: 310,
    paddingHorizontal: 9,
  },
  item: {
    flex: 1,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  label: {
    ...TYPOGRAPHY.tab,
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.text,
  },
});
