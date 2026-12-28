import { TextInputProps } from "react-native";
import { validateEmail } from "./settings.service";

/** Information du compte à modifier. Une popup pour chacune. */
export type AccountChange = "email" | "password" | "username";

export type FieldName = "email" | "password" | "newPassword" | "username";

export type AccountValues = Record<FieldName, string>;
export type AccountErrors = Partial<Record<FieldName, string>>;

export const EMPTY_VALUES: AccountValues = {
  email: "",
  password: "",
  newPassword: "",
  username: "",
};

interface Field extends Pick<TextInputProps, "placeholder" | "keyboardType" | "secureTextEntry"> {
  name: FieldName;
  label: string;
}

const EMAIL_FIELD: Field = {
  name: "email",
  label: "Email",
  placeholder: "alex@exemple.fr",
  keyboardType: "email-address",
};
const PASSWORD_FIELD: Field = {
  name: "password",
  label: "Mot de passe",
  placeholder: "Ton mot de passe",
  secureTextEntry: true,
};

export const ACCOUNT_SHEETS: Record<
  AccountChange,
  { title: string; text: string; fields: Field[] }
> = {
  email: {
    title: "Change ton email",
    text: "Vérifie que la nouvelle adresse est valide et que tu y as accès : c’est elle qui servira à te connecter.",
    fields: [
      { ...EMAIL_FIELD, label: "Nouvel email", placeholder: "nouvelle@adresse.fr" },
      PASSWORD_FIELD,
    ],
  },
  password: {
    title: "Change ton mot de passe",
    text: "Retiens-le bien : il te sera demandé à la prochaine connexion.",
    fields: [
      EMAIL_FIELD,
      { ...PASSWORD_FIELD, label: "Mot de passe actuel" },
      {
        name: "newPassword",
        label: "Nouveau mot de passe",
        placeholder: "Nouveau mot de passe",
        secureTextEntry: true,
      },
    ],
  },
  username: {
    title: "Change ton nom",
    text: "C’est celui qui s’affiche sur ton accueil.",
    fields: [
      EMAIL_FIELD,
      PASSWORD_FIELD,
      { name: "username", label: "Nouveau nom", placeholder: "Alex" },
    ],
  },
};

const EMPTY_FIELD_ERRORS: AccountValues = {
  email: "Saisis une adresse email.",
  password: "Saisis ton mot de passe.",
  newPassword: "Choisis un mot de passe.",
  username: "Choisis un nom.",
};

/** Erreurs à afficher sous les champs. Objet vide si tout est bon. */
export function getAccountErrors(change: AccountChange, values: AccountValues): AccountErrors {
  const errors: AccountErrors = {};
  ACCOUNT_SHEETS[change].fields.forEach(({ name }) => {
    if (!values[name]) errors[name] = EMPTY_FIELD_ERRORS[name];
  });
  if (values.email && !validateEmail(values.email)) {
    errors.email = "Cette adresse n’est pas valide.";
  }
  return errors;
}
