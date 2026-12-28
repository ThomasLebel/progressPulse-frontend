import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s12,
    paddingHorizontal: SPACING.s22,
    paddingBottom: SPACING.s12,
  },
  /** Petit écran : les boutons passent sous le nom. */
  stacked: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: SPACING.s8,
  },
  texts: {
    flex: 1,
    minHeight: SIZES.touch,
    justifyContent: "center",
  },
  title: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    marginTop: 2,
    color: COLORS.textMuted,
  },
  actions: {
    flexDirection: "row",
    flexShrink: 0,
    gap: 6,
  },
  action: {
    paddingHorizontal: SPACING.s12,
  },
  actionWithIcon: {
    paddingLeft: SPACING.s12,
    paddingRight: SPACING.s16,
  },
});
