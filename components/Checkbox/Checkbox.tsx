import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./Checkbox.styles";

interface CheckboxProps {
  label: string;
  isChecked: boolean;
  isDisabled?: boolean;
  onToggle: () => void;
}

export default function Checkbox({ label, isChecked, isDisabled, onToggle }: CheckboxProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.row}
      onPress={onToggle}
      disabled={isDisabled}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: isChecked, disabled: !!isDisabled }}
    >
      <View style={[styles.box, isChecked && styles.boxChecked]}>
        {isChecked && <Icon name="valider" size={12} color={COLORS.onAccent} />}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}
