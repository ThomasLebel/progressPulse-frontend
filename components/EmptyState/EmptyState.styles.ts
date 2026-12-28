import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: SPACING.s8,
    paddingVertical: 36,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.borderDashed,
    borderRadius: RADIUS.card,
  },
  badge: {
    marginBottom: 6,
  },
  title: {
    ...TYPOGRAPHY.sectionTitle,
    textAlign: "center",
    color: COLORS.text,
  },
  text: {
    ...TYPOGRAPHY.label,
    textAlign: "center",
    color: COLORS.textMuted,
  },
});
