import { FontAwesome6 } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import ExerciseImage from "../../../../../components/ExerciseImage";
import { COLORS } from "../../../../../constants/theme";
import { Exercise } from "../../../../../shared/types";
import { styles } from "./ReplacementRow.styles";

interface ReplacementRowProps {
  exercise: Exercise;
  isInSession: boolean;
  onPress: () => void;
}

export default function ReplacementRow({
  exercise,
  isInSession,
  onPress,
}: ReplacementRowProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={onPress}
      disabled={isInSession}
      accessibilityLabel={`Choisir l'exercice ${exercise.name}`}
    >
      <ExerciseImage exerciseID={exercise._id} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {exercise.name}
        </Text>
        <Text style={styles.detail}>
          {isInSession ? "Déjà dans la séance" : exercise.muscleGroupe}
        </Text>
      </View>
      <FontAwesome6
        name={isInSession ? "check" : "chevron-right"}
        size={16}
        color={isInSession ? COLORS.accent : COLORS.textSecondary}
      />
    </TouchableOpacity>
  );
}
