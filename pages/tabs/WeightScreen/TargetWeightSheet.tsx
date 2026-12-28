import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import AlertMessage from "../../../components/AlertMessage";
import DividedCard from "../../../components/DividedCard";
import Sheet from "../../../components/Sheet";
import SheetActions from "../../../components/SheetActions";
import Stepper from "../../../components/Stepper";
import TextField from "../../../components/TextField";
import { COLORS } from "../../../constants/theme";
import { formatDateField, TargetForm, WEIGHT_RULES } from "./weight.service";
import { styles } from "./WeightScreen.styles";

interface TargetWeightSheetProps {
  isOpen: boolean;
  form: TargetForm;
  onChange: (changes: Partial<TargetForm>) => void;
  error: string;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export default function TargetWeightSheet({
  isOpen,
  form,
  onChange,
  error,
  isSaving,
  onClose,
  onSubmit,
}: TargetWeightSheetProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const dateText = formatDateField(form.date);

  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title="Définis ton objectif"
      text="Un poids et une date pour suivre ta progression."
      actions={
        <SheetActions
          onCancel={onClose}
          isCancelDisabled={isSaving}
          submit={{
            label: isSaving ? "Enregistrement…" : "Enregistrer",
            icon: "valider",
            isDisabled: isSaving,
            onPress: onSubmit,
          }}
        />
      }
    >
      <DividedCard>
        <Stepper
          label="Poids de départ"
          hint="en kg"
          kind="decimal"
          {...WEIGHT_RULES}
          value={form.initialWeight}
          onChange={(initialWeight) => onChange({ initialWeight })}
        />
        <Stepper
          label="Objectif"
          hint="en kg"
          kind="decimal"
          {...WEIGHT_RULES}
          value={form.weight}
          onChange={(weight) => onChange({ weight })}
        />
      </DividedCard>

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.dateField}
        onPress={() => setIsDatePickerOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Date visée : ${dateText}`}
      >
        <View pointerEvents="none">
          <TextField label="Date visée" value={dateText} editable={false} />
        </View>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerOpen}
        mode="date"
        date={form.date}
        minimumDate={new Date()}
        onConfirm={(date) => {
          setIsDatePickerOpen(false);
          onChange({ date });
        }}
        onCancel={() => setIsDatePickerOpen(false)}
        locale="fr-FR"
        confirmTextIOS="Valider"
        cancelTextIOS="Annuler"
        isDarkModeEnabled
        themeVariant="dark"
        buttonTextColorIOS={COLORS.text}
        pickerContainerStyleIOS={styles.datePicker}
      />

      {!!error && (
        <View style={styles.alert}>
          <AlertMessage message={error} />
        </View>
      )}
    </Sheet>
  );
}
