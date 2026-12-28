import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/theme";

export const styles = StyleSheet.create({
  container: {
    height: 330,
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: COLORS.photo,
  },
  image: {
    width: "65%",
    height: "72%",
    marginBottom: 34,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
  },
});
