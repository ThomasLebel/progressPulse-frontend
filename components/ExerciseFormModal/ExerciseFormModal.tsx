import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { COLORS } from "../../constants/theme";
import Underline from "../Underline";
import { styles } from "./ExerciseFormModal.styles";
import { ExerciseForm } from "./useExerciseForm";

interface ExerciseFormModalProps {
  form: ExerciseForm;
  info?: string;
  submitLabel: string;
  isSaving: boolean;
  saveError?: string;
  /** Texte de la case « programme ». Sans lui, la case est masquée. */
  permanentLabel?: string;
  onClose: () => void;
  onSubmit: () => void;
  onTogglePermanent?: () => void;
}

export default function ExerciseFormModal({
  form,
  info = "Saisis tes données pour suivre ta progression !",
  submitLabel,
  isSaving,
  saveError,
  permanentLabel,
  onClose,
  onSubmit,
  onTogglePermanent,
}: ExerciseFormModalProps) {
  const { isCardio, values } = form;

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
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.modalTitleContainer}>
              <Text style={styles.modalTitle}>{form.exercise?.name}</Text>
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
                {info}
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
                onChangeText={(value) => form.change("charge", value)}
                value={values.charge}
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
                    onChangeText={(value) => form.change("nbSets", value)}
                    accessibilityLabel="Entrez le nombres de série pour l'exercice"
                    value={values.nbSets}
                  />
                  <Text style={styles.inputText}>Nombre de répétitions</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Nombre de répétitions"
                    placeholderTextColor={COLORS.textSecondary}
                    keyboardType="numeric"
                    onChangeText={(value) => form.change("nbReps", value)}
                    accessibilityLabel="Entrez le nombres de répétitions pour l'exercice"
                    value={values.nbReps}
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
                  onChangeText={(value) => form.change("restMinutes", value)}
                  accessibilityLabel="Entrez le nombres de minutes pour l'exercice"
                  value={values.restMinutes}
                />
                <Text style={styles.inputText}>{isCardio ? "h" : "min"}</Text>
                <TextInput
                  style={styles.restInput}
                  placeholder="Secondes"
                  placeholderTextColor={COLORS.textSecondary}
                  keyboardType="numeric"
                  onChangeText={(value) => form.change("restSeconds", value)}
                  accessibilityLabel="Entrez le nombres de secondes pour l'exercice"
                  value={values.restSeconds}
                />
                <Text style={styles.inputText}>{isCardio ? "min" : "sec"}</Text>
              </View>
            </View>
            {permanentLabel && (
              <Pressable
                style={styles.checkboxRow}
                onPress={onTogglePermanent}
                disabled={isSaving}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: form.isPermanent }}
              >
                <View
                  style={[
                    styles.checkbox,
                    form.isPermanent && styles.checkboxChecked,
                  ]}
                >
                  {form.isPermanent && (
                    <FontAwesome
                      name="check"
                      size={14}
                      color={COLORS.background}
                    />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>{permanentLabel}</Text>
              </Pressable>
            )}
            {form.hasInvalidFields && (
              <Text style={styles.errorMessage}>
                Veuillez remplir tous les champs
              </Text>
            )}
            {saveError && <Text style={styles.errorMessage}>{saveError}</Text>}
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, isSaving && styles.buttonDisabled]}
              onPress={onSubmit}
              disabled={isSaving}
              accessibilityHint="Ferme la modale"
            >
              <Text style={styles.buttonText}>
                {isSaving ? "Enregistrement…" : submitLabel}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
