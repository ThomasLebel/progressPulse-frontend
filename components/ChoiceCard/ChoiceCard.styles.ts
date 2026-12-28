import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.s16,
    padding: SPACING.s16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
  },
  texts: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.sectionTitle,
    marginBottom: 3,
    color: COLORS.text,
  },
  text: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  action: {
    paddingHorizontal: SPACING.s16,
  },
});
