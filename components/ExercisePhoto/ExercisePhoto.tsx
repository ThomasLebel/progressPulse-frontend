import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";
import { COLORS } from "../../constants/theme";
import ExerciseImage from "../ExerciseImage";
import { styles } from "./ExercisePhoto.styles";

interface ExercisePhotoProps {
  exerciseID: string;
  name: string;
}

/**
 * Démonstration en haut de l'écran, fondue dans le fond. L'écran doit commencer
 * à `COLORS.bgPhoto`, et non `bgTop`, pour que la jointure ne se voie pas.
 */
export default function ExercisePhoto({ exerciseID, name }: ExercisePhotoProps) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Démonstration : ${name}`}
    >
      <ExerciseImage exerciseID={exerciseID} style={styles.image} contentFit="contain" />
      <LinearGradient colors={[COLORS.bgPhotoClear, COLORS.bgPhoto]} style={styles.fade} />
    </View>
  );
}
