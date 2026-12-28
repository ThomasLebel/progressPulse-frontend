import { Image } from "expo-image";
import { Text, TouchableOpacity } from "react-native";
import { MuscleGroupIcon } from "../../utils/muscleGroupIcons";
import { styles } from "./MuscleTile.styles";

interface MuscleTileProps extends MuscleGroupIcon {
  onPress: () => void;
}

/** Tuile d'un groupe musculaire. La largeur vient de la grille, sur deux colonnes. */
export default function MuscleTile({ name, source, onPress }: MuscleTileProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.tile}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={name}
    >
      <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit>
        {name}
      </Text>
      <Image source={source} style={styles.image} contentFit="contain" />
    </TouchableOpacity>
  );
}
