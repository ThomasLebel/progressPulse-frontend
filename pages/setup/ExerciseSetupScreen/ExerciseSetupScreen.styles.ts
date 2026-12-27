import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  background: {
    ...StyleSheet.absoluteFill,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
    marginBottom: 28,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 12,
    maxWidth: 340,
  },
  progressContainer: {
    width: "100%",
    maxWidth: 340,
    height: 80,
    marginTop: 28,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  progressTrack: {
    width: "100%",
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    backgroundColor: COLORS.borderSubtle,
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  progressText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
  },
  // Hauteur réservée : le contenu ne saute pas quand les boutons apparaissent.
  footer: {
    width: "100%",
    maxWidth: 340,
    minHeight: 190,
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  hint: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: "center",
  },
  errorMessage: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 4,
  },
});
