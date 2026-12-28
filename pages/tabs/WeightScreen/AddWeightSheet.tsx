import { View } from "react-native";
import AlertMessage from "../../../components/AlertMessage";
import Sheet from "../../../components/Sheet";
import SheetActions from "../../../components/SheetActions";
import Stepper from "../../../components/Stepper";
import { WEIGHT_RULES } from "./weight.service";
import { styles } from "./WeightScreen.styles";

interface AddWeightSheetProps {
  isOpen: boolean;
  weight: number;
  onChangeWeight: (weight: number) => void;
  error: string;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export default function AddWeightSheet({
  isOpen,
  weight,
  onChangeWeight,
  error,
  isSaving,
  onClose,
  onSubmit,
}: AddWeightSheetProps) {
  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title="Ajoute ton poids"
      text="Il s’affichera sur la courbe, à la date du jour."
      actions={
        <SheetActions
          onCancel={onClose}
          isCancelDisabled={isSaving}
          submit={{
            label: isSaving ? "Enregistrement…" : "Ajouter",
            icon: "plus",
            isDisabled: isSaving,
            onPress: onSubmit,
          }}
        />
      }
    >
      <Stepper
        label="Poids"
        isLabelHidden
        hint="en kg"
        size="large"
        kind="decimal"
        {...WEIGHT_RULES}
        value={weight}
        onChange={onChangeWeight}
      />
      {!!error && (
        <View style={styles.alert}>
          <AlertMessage message={error} />
        </View>
      )}
    </Sheet>
  );
}
