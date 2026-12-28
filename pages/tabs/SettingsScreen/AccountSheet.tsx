import { View } from "react-native";
import AlertMessage from "../../../components/AlertMessage";
import Sheet from "../../../components/Sheet";
import SheetActions from "../../../components/SheetActions";
import TextField from "../../../components/TextField";
import { ACCOUNT_SHEETS } from "./accountForm.service";
import { styles } from "./SettingsScreen.styles";
import { AccountForm } from "./useAccountForm";

/** Popup commune à l'email, au mot de passe et au nom. */
export default function AccountSheet({ form }: { form: AccountForm }) {
  const { title, text, fields } = ACCOUNT_SHEETS[form.change];

  return (
    <Sheet
      isOpen={form.isOpen}
      isDismissable={!form.isSaving}
      onClose={form.close}
      title={title}
      text={text}
      actions={
        <SheetActions
          onCancel={form.close}
          isCancelDisabled={form.isSaving}
          submit={{
            label: form.isSaving ? "Enregistrement…" : "Enregistrer",
            icon: "valider",
            isDisabled: form.isSaving,
            onPress: form.submit,
          }}
        />
      }
    >
      <View style={styles.fields}>
        {fields.map(({ name, ...field }) => (
          <TextField
            key={name}
            {...field}
            value={form.values[name]}
            onChangeText={(value) => form.setValue(name, value)}
            error={form.fieldErrors[name]}
            autoCapitalize={name === "username" ? "sentences" : "none"}
            autoCorrect={false}
            editable={!form.isSaving}
          />
        ))}
        {!!form.saveError && <AlertMessage message={form.saveError} />}
      </View>
    </Sheet>
  );
}
