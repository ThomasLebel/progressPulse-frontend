import { StyleSheet } from "react-native";
import { COLORS, SIZES, SPACING, TABULAR_NUMS, TYPOGRAPHY } from "../../../constants/theme";

/** Entre l'anneau et les boutons −15 et +15. */
export const RING_GAP = SPACING.s16;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING.s14,
    paddingHorizontal: SPACING.s22,
  },
  header: {
    minHeight: SIZES.touch,
  },
  title: {
    ...TYPOGRAPHY.screenTitle,
    textAlign: "center",
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    ...TABULAR_NUMS,
    marginTop: 2,
    textAlign: "center",
    color: COLORS.textMuted,
  },
  ringRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: RING_GAP,
    marginTop: 40,
    marginBottom: 20,
  },
  timerActions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: SPACING.s10,
    marginBottom: 40,
  },
  /** Petit écran : les boutons passent l'un sous l'autre, pour ne pas couper leur texte. */
  timerActionsNarrow: {
    flexWrap: "wrap",
  },
  toggle: {
    minWidth: 122,
  },
  next: {
    flexShrink: 1,
  },
  card: {
    gap: 18,
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.s16,
    paddingBottom: 6,
  },
  step: {
    minHeight: SIZES.touch,
    alignSelf: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.s14,
  },
  stepText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
});
