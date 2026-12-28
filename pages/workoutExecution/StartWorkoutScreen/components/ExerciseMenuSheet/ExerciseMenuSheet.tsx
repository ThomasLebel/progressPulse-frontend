import { Text, TouchableOpacity } from "react-native";
import Button from "../../../../../components/Button";
import Icon from "../../../../../components/Icon";
import Sheet from "../../../../../components/Sheet";
import { COLORS } from "../../../../../constants/theme";
import { styles } from "./ExerciseMenuSheet.styles";

interface ExerciseMenuSheetProps {
  isOpen: boolean;
  exerciseName: string;
  onReplace: () => void;
  onClose: () => void;
}

/** Options d'un exercice pas encore commencé. */
export default function ExerciseMenuSheet({
  isOpen,
  exerciseName,
  onReplace,
  onClose,
}: ExerciseMenuSheetProps) {
  return (
    <Sheet
      isOpen={isOpen}
      title={exerciseName}
      onClose={onClose}
      actions={
        <Button
          variant="secondary"
          size="sheet"
          label="Annuler"
          style={styles.cancel}
          onPress={onClose}
        />
      }
    >
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.action}
        onPress={onReplace}
        accessibilityRole="button"
      >
        <Icon name="remplacer" size={20} color={COLORS.accent} />
        <Text style={styles.label}>Remplacer l’exercice</Text>
      </TouchableOpacity>
    </Sheet>
  );
}
