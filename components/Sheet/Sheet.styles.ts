import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.scrim,
  },
  scrimButton: {
    flex: 1,
  },
  sheet: {
    flexShrink: 1,
    backgroundColor: COLORS.sheet,
    borderTopWidth: 1,
    borderColor: COLORS.borderStrong,
    borderTopLeftRadius: RADIUS.sheet,
    borderTopRightRadius: RADIUS.sheet,
  },
  header: {
    paddingTop: SPACING.s12,
    paddingHorizontal: SPACING.s22,
  },
  grip: {
    width: 36,
    height: 4,
    alignSelf: "center",
    marginBottom: 18,
    borderRadius: RADIUS.bar,
    backgroundColor: COLORS.grip,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s14,
  },
  headerTexts: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.sheetTitle,
    color: COLORS.text,
  },
  text: {
    ...TYPOGRAPHY.label,
    lineHeight: 20,
    marginTop: 5,
    color: COLORS.textMuted,
  },
  body: {
    flexShrink: 1,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    paddingTop: 18,
    paddingHorizontal: SPACING.s22,
  },
  actions: {
    flexDirection: "row",
    gap: SPACING.s10,
    paddingTop: SPACING.s22,
    paddingHorizontal: SPACING.s22,
  },
});
