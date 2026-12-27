import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Underline from "../../../../../components/Underline";
import { COLORS } from "../../../../../constants/theme";
import { ExerciseForm } from "../../hooks/useExerciseForm";
import { styles } from "./AddExerciseModal.styles";

interface AddExerciseModalProps {
  form: ExerciseForm;
  isCardio: boolean;
  isSaving: boolean;
  hasSaveFailed: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export default function AddExerciseModal({
  form,
  isCardio,
  isSaving,
  hasSaveFailed,
  onClose,
  onSubmit,
}: AddExerciseModalProps) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={form.isOpen}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalBackground}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.modalView}>
          <View style={styles.crossContainer}>
            <FontAwesome
              name={"times"}
              size={24}
              color={COLORS.textSecondary}
              onPress={onClose}
              accessibilityLabel="Fermer la modale"
            />
          </View>
          <View style={styles.modalTitleContainer}>
            <Text style={styles.modalTitle}>{form.exerciseName}</Text>
            <Underline width={70} />
          </View>
          <View style={styles.infoContainer}>
            <FontAwesome
              name={"info-circle"}
              size={18}
              color={COLORS.primary}
              style={styles.infoIcon}
            />
            <Text style={styles.textInfo}>
              Saisis tes données pour suivre ta progression !
            </Text>
          </View>
          <View style={styles.inputsContainer}>
            {isCardio ? (
              <Text style={styles.inputText}>Resistance / Inclinaison</Text>
            ) : (
              <Text style={styles.inputText}>Charge (Kg)</Text>
            )}
            <TextInput
              style={styles.input}
              placeholder={isCardio ? "Resistance/Inclinaison" : "Charge"}
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="numeric"
              onChangeText={form.setCharge}
              value={form.charge}
              accessibilityLabel="Entrez la charge ou la résistance pour l'exercice"
            />
            {!isCardio && (
              <>
                <Text style={styles.inputText}>Nombre de séries</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Nombre de séries"
                  placeholderTextColor={COLORS.textSecondary}
                  keyboardType="numeric"
                  onChangeText={form.setNbSets}
                  accessibilityLabel="Entrez le nombres de série pour l'exercice"
                  value={form.nbSets}
                />
                <Text style={styles.inputText}>Nombre de répétitions</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Nombre de répétitions"
                  placeholderTextColor={COLORS.textSecondary}
                  keyboardType="numeric"
                  onChangeText={form.setNbReps}
                  accessibilityLabel="Entrez le nombres de répétitions pour l'exercice"
                  value={form.nbReps}
                />
              </>
            )}
            {isCardio ? (
              <Text style={styles.inputText}>Durée</Text>
            ) : (
              <Text style={styles.inputText}>Temps de repos</Text>
            )}
            <View style={styles.restTimeContainer}>
              <TextInput
                style={styles.restInput}
                placeholder="Minutes"
                placeholderTextColor={COLORS.textSecondary}
                keyboardType="numeric"
                onChangeText={form.setRestMinutes}
                accessibilityLabel="Entrez le nombres de minutes pour l'exercice"
                value={form.restMinutes}
              />
              <Text style={styles.inputText}>{isCardio ? "h" : "min"}</Text>
              <TextInput
                style={styles.restInput}
                placeholder="Secondes"
                placeholderTextColor={COLORS.textSecondary}
                keyboardType="numeric"
                onChangeText={form.setRestSeconds}
                accessibilityLabel="Entrez le nombres de secondes pour l'exercice"
                value={form.restSeconds}
              />
              <Text style={styles.inputText}>{isCardio ? "min" : "sec"}</Text>
            </View>
          </View>
          {form.emptyFields && (
            <Text style={styles.errorMessage}>
              Veuillez remplir tous les champs
            </Text>
          )}
          {hasSaveFailed && (
            <Text style={styles.errorMessage}>
              L'exercice n'a pas pu être ajouté. Vérifie ta connexion puis
              réessaie
            </Text>
          )}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.button, isSaving && styles.buttonDisabled]}
            onPress={onSubmit}
            disabled={isSaving}
            accessibilityLabel="Ajouter l'exercice avec les modifications faites à la séance"
            accessibilityHint="Ferme la modale"
          >
            <Text style={styles.buttonText}>
              {isSaving ? "Ajout en cours…" : "Ajouter à la séance"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
