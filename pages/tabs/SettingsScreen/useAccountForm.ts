import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../reducers/store.types";
import { updateEmail, updateUsername } from "../../../reducers/user";
import { getServerErrorMessage } from "../../../utils/serverError";
import {
  AccountChange,
  AccountErrors,
  EMPTY_VALUES,
  FieldName,
  getAccountErrors,
} from "./accountForm.service";
import { apiChangeEmail, apiChangePassword, apiChangeUsername } from "./settingsScreen.api";

export type AccountForm = ReturnType<typeof useAccountForm>;

/** Changement de l'email, du mot de passe ou du nom, dans une popup. */
export function useAccountForm() {
  const token = useSelector((state: RootState) => state.user.value.token) ?? "";
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [change, setChange] = useState<AccountChange>("email");
  const [values, setValues] = useState(EMPTY_VALUES);
  const [fieldErrors, setFieldErrors] = useState<AccountErrors>({});
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Le formulaire se vide à l'ouverture : la popup garde son contenu pendant sa fermeture.
  const open = (accountChange: AccountChange) => {
    setChange(accountChange);
    setValues(EMPTY_VALUES);
    setFieldErrors({});
    setSaveError("");
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const setValue = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setSaveError("");
  };

  const send = async () => {
    const { email, password, newPassword, username } = values;
    if (change === "email") {
      const data = await apiChangeEmail(email, password, token);
      if (data.result) dispatch(updateEmail(data.newEmail!));
      return data;
    }
    if (change === "username") {
      const data = await apiChangeUsername(email, password, username, token);
      if (data.result) dispatch(updateUsername(data.newUsername!));
      return data;
    }
    return apiChangePassword(email, password, newPassword, token);
  };

  const submit = async () => {
    const errors = getAccountErrors(change, values);
    setFieldErrors(errors);
    setSaveError("");
    if (Object.keys(errors).length > 0) return;

    setIsSaving(true);
    const data = await send().catch((error: unknown): null => {
      console.error("account fetch error:", error);
      return null;
    });
    setIsSaving(false);
    if (!data) {
      setSaveError("Pas de réseau. Vérifie ta connexion et réessaie.");
    } else if (!data.result) {
      setSaveError(getServerErrorMessage(data.error));
    } else {
      close();
    }
  };

  return { isOpen, change, values, fieldErrors, saveError, isSaving, open, close, setValue, submit };
}
