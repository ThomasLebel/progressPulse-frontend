import { Text, TouchableOpacity } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./LinkRow.styles";

interface LinkRowProps {
  label: string;
  onPress: () => void;
}

/** Ligne seule qui mène à un autre écran. */
export default function LinkRow({ label, onPress }: LinkRowProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.row}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      <Icon name="chevronDroite" size={11} color={COLORS.accent} />
    </TouchableOpacity>
  );
}
