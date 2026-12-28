import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon, { getWorkoutLogoIcon } from "../Icon";
import { styles } from "./SessionCard.styles";

interface SessionCardProps {
  name: string;
  /** Logo enregistré dans `workout.image`. */
  image?: string | null;
  /** « 41 min » */
  duration: string;
  /** « 6 exercices » */
  exerciseCount: string;
  onPress: () => void;
}

/** Carte d'une séance enregistrée. La largeur vient de la grille, sur deux colonnes. */
export default function SessionCard({ name, image, duration, exerciseCount, onPress }: SessionCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Séance ${name}. ${duration}, ${exerciseCount}`}
    >
      <View style={styles.top}>
        <Icon name={getWorkoutLogoIcon(image)} size={19} color={COLORS.textMuted} />
        <View style={styles.play}>
          <Icon name="play" size={10} color={COLORS.accent} />
        </View>
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {name}
      </Text>
      <Text style={styles.detail}>{duration}</Text>
      <Text style={[styles.detail, styles.lastDetail]}>{exerciseCount}</Text>
    </TouchableOpacity>
  );
}

/** Toujours la dernière de la grille. */
export function AddSessionCard({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.add}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Ajouter une séance"
    >
      <Icon name="plus" size={22} color={COLORS.accent} />
      <Text style={styles.addLabel}>Ajouter</Text>
    </TouchableOpacity>
  );
}
