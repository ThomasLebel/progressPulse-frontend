import { Text, TouchableOpacity } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./IconButton.styles";

interface IconButtonProps {
  icon?: "plus" | "moins";
  /** Texte court à la place de l'icône, ex. « +15 ». */
  text?: string;
  size?: "small" | "large";
  /** Nomme ce qui change : « Augmenter les répétitions ». */
  accessibilityLabel: string;
  accessibilityHint?: string;
  onPress: () => void;
  onLongPress?: () => void;
  onPressOut?: () => void;
}

/** Bouton rond pour régler une valeur. */
export default function IconButton({
  icon,
  text,
  size = "small",
  accessibilityLabel,
  accessibilityHint,
  onPress,
  onLongPress,
  onPressOut,
}: IconButtonProps) {
  const isLarge = size === "large";

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.button, isLarge && styles.large]}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressOut={onPressOut}
      delayLongPress={400}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      {icon && (
        <Icon
          name={icon}
          size={isLarge ? 22 : 20}
          color={icon === "plus" ? COLORS.accent : COLORS.text}
        />
      )}
      {text && (
        <Text style={styles.text} maxFontSizeMultiplier={1.2}>
          {text}
        </Text>
      )}
    </TouchableOpacity>
  );
}
