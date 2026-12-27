import { StyleSheet } from "react-native";
import { COLORS } from "../../../../../constants/theme";

export const styles = StyleSheet.create({
  card: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 16,
    marginBottom: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    backgroundColor: COLORS.cardBackground,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 10,
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  detail: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});
