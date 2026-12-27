import { FontAwesome6 } from '@expo/vector-icons';
import { Modal, Pressable, Text, View } from 'react-native';
import { COLORS } from '../../../../../constants/theme';
import { styles } from './ExerciseMenuModal.styles';

interface ExerciseMenuModalProps {
  visible: boolean;
  exerciseName: string;
  onReplace: () => void;
  onClose: () => void;
}

export default function ExerciseMenuModal({
  visible,
  exerciseName,
  onReplace,
  onClose,
}: ExerciseMenuModalProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.container}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityLabel="Fermer le menu"
        />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>{exerciseName}</Text>
          <Pressable style={styles.action} onPress={onReplace} accessibilityRole="button">
            <FontAwesome6 name="right-left" size={18} color={COLORS.accent} />
            <Text style={styles.actionText}>Remplacer l'exercice</Text>
          </Pressable>
          <Pressable style={styles.cancelBtn} onPress={onClose} accessibilityRole="button">
            <Text style={styles.cancelText}>Annuler</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
