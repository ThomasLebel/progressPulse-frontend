import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon, { IconName } from "../Icon";
import IconBadge from "../IconBadge";
import { styles } from "./ChoiceCard.styles";

interface ChoiceCardProps {
  icon: IconName;
  title: string;
  text: string;
  onPress: () => void;
}

/** Choix d'un parcours, quand l'écran n'en propose que deux à quatre. */
export default function ChoiceCard({ icon, title, text, onPress }: ChoiceCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${text}`}
    >
      <IconBadge icon={icon} />
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
      <Icon name="chevronDroite" size={12} color={COLORS.textMuted} />
    </TouchableOpacity>
  );
}
