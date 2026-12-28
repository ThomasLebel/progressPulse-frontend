import { Text, View } from "react-native";
import AlertMessage from "../AlertMessage";
import LogoPicker from "../LogoPicker";
import Sheet from "../Sheet";
import SheetActions from "../SheetActions";
import TextField from "../TextField";
import { styles } from "./SessionNameSheet.styles";

interface SessionNameSheetProps {
  isOpen: boolean;
  /** « Nomme ta séance » ou « Modifie ta séance ». */
  title: string;
  name: string;
  onChangeName: (name: string) => void;
  /** Nom du logo enregistré dans `workout.image`. */
  logo: string;
  onChangeLogo: (logo: string) => void;
  /** Nom vide ou déjà pris. */
  nameError?: string;
  /** Échec de l'enregistrement. */
  saveError?: string;
  isSaving?: boolean;
  submitLabel: string;
  onClose: () => void;
  onSubmit: () => void;
}

/** Nom et logo d'une séance, à la création comme à la modification. */
export default function SessionNameSheet({
  isOpen,
  title,
  name,
  onChangeName,
  logo,
  onChangeLogo,
  nameError,
  saveError,
  isSaving = false,
  submitLabel,
  onClose,
  onSubmit,
}: SessionNameSheetProps) {
  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title={title}
      actions={
        <SheetActions
          onCancel={onClose}
          isCancelDisabled={isSaving}
          submit={{
            label: isSaving ? "Enregistrement…" : submitLabel,
            icon: "valider",
            isDisabled: isSaving,
            onPress: onSubmit,
          }}
        />
      }
    >
      <TextField
        label="Nom de la séance"
        placeholder="Saisis un nom"
        value={name}
        onChangeText={onChangeName}
        error={nameError}
        returnKeyType="done"
      />
      <Text style={styles.logoLabel}>Logo</Text>
      <LogoPicker value={logo} onChange={onChangeLogo} />
      {saveError && (
        <View style={styles.alert}>
          <AlertMessage message={saveError} />
        </View>
      )}
    </Sheet>
  );
}
