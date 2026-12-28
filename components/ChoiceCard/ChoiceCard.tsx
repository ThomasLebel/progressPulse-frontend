import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Button from "../Button";
import Icon, { IconName } from "../Icon";
import IconBadge from "../IconBadge";
import { styles } from "./ChoiceCard.styles";

interface ChoiceCardProps {
  icon: IconName;
  title: string;
  text: string;
  /** « Ajouter » : l'action se fait alors avec un bouton, au lieu de toute la carte. */
  actionLabel?: string;
  onPress: () => void;
}

/** Choix d'un parcours, quand l'écran n'en propose que deux à quatre. */
export default function ChoiceCard({ icon, title, text, actionLabel, onPress }: ChoiceCardProps) {
  const content = (
    <>
      <IconBadge icon={icon} />
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
    </>
  );

  if (actionLabel) {
    return (
      <View style={styles.card}>
        {content}
        <Button
          variant="soft"
          label={actionLabel}
          accessibilityLabel={`${actionLabel} ${title}`}
          style={styles.action}
          onPress={onPress}
        />
      </View>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${text}`}
    >
      {content}
      <Icon name="chevronDroite" size={12} color={COLORS.textMuted} />
    </TouchableOpacity>
  );
}
