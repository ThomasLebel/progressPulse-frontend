import { useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../models/navigation";
import {
  FieldErrors,
  getEmailError,
  hasErrors,
  NETWORK_ERROR,
  withTimeout,
} from "../auth.service";
import { getServerErrorMessage } from "../../../utils/serverError";
import {
  sendForgotPasswordEmail,
  verifyResetToken,
  changeForgottenPassword,
} from "./passwordForgotten.api";

type PasswordForgottenNavigation = NativeStackNavigationProp<
  RootStackParamList,
  "passwordForgotten"
>;
type Step = "email" | "code" | "password" | "done";
type FieldName = "email" | "code" | "password" | "confirmPassword";

export function usePasswordForgottenScreen(navigation: PasswordForgottenNavigation) {
  const [step, setStep] = useState<Step>("email");
  const [values, setValues] = useState({ email: "", code: "", password: "", confirmPassword: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<FieldName>>({});
  const [requestError, setRequestError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const setValue = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setRequestError("");
  };

  const goToStep = (nextStep: Step) => {
    setFieldErrors({});
    setRequestError("");
    setStep(nextStep);
  };

  /** Vérifie les champs, puis envoie la requête si tout est bon. */
  const submit = async (errors: FieldErrors<FieldName>, request: () => Promise<void>) => {
    if (isLoading) return;
    setFieldErrors(errors);
    setRequestError("");
    if (hasErrors(errors)) return;

    setIsLoading(true);
    await request().catch(() => setRequestError(NETWORK_ERROR));
    setIsLoading(false);
  };

  const handleEmail = () =>
    submit({ email: getEmailError(values.email) }, async () => {
      const data = await withTimeout(sendForgotPasswordEmail(values.email));
      if (data.result) goToStep("code");
      else setRequestError(getServerErrorMessage(data.error));
    });

  const handleCode = () =>
    submit({ code: values.code ? undefined : "Saisis le code reçu par mail." }, async () => {
      const data = await withTimeout(verifyResetToken(values.email, values.code));
      if (data.result) goToStep("password");
      else setFieldErrors({ code: "Ce code n’est pas valide." });
    });

  const handlePassword = () => {
    const { email, code, password, confirmPassword } = values;
    const errors: FieldErrors<FieldName> = !password
      ? { password: "Choisis un mot de passe." }
      : password !== confirmPassword
        ? { confirmPassword: "Les mots de passe ne correspondent pas." }
        : {};

    return submit(errors, async () => {
      const data = await withTimeout(changeForgottenPassword(email, code, password));
      if (data.result) goToStep("done");
      else setRequestError("Ton code n’est plus valide. Demande-en un nouveau.");
    });
  };

  const handleGoToSignin = () => {
    navigation.navigate("Signin", undefined, { pop: true });
  };

  const handleBack = () => {
    if (step === "code") goToStep("email");
    else if (step === "password") goToStep("code");
    else handleGoToSignin();
  };

  return {
    step,
    values,
    setValue,
    fieldErrors,
    requestError,
    isLoading,
    handleEmail,
    handleCode,
    handlePassword,
    handleBack,
    handleGoToSignin,
  };
}
