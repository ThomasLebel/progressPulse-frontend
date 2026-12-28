import { StyleSheet } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.pageTitle,
    marginTop: SPACING.s22,
    textAlign: "center",
    color: COLORS.text,
  },
  fields: {
    marginTop: SPACING.s22,
    gap: SPACING.s14,
  },
  forgotten: {
    alignSelf: "flex-end",
  },
});
