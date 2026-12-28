import { Text, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./AlertMessage.styles";

/** Erreur générale, à placer juste au-dessus du bouton principal. */
export default function AlertMessage({ message }: { message: string }) {
  return (
    <View style={styles.container} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Icon name="alerte" size={18} color={COLORS.danger} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}
