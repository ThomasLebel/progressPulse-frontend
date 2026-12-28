import { useState } from "react";
import { useDispatch } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { login } from "../../../reducers/user";
import { RootStackParamList } from "../../../models/navigation";
import {
  FieldErrors,
  getEmailError,
  hasErrors,
  NETWORK_ERROR,
  withTimeout,
} from "../auth.service";
import { getServerErrorMessage } from "../../../utils/serverError";
import { signupUser } from "./signup.api";

type SignupNavigation = NativeStackNavigationProp<RootStackParamList, "Signup">;
type FieldName = "username" | "email" | "password";

export function useSignupScreen(navigation: SignupNavigation) {
  const dispatch = useDispatch();

  const [values, setValues] = useState({ username: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<FieldName>>({});
  const [signupError, setSignupError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const setValue = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setSignupError("");
  };

  const signup = async () => {
    const { username, email, password } = values;
    const data = await withTimeout(signupUser(username, email, password));
    if (!data.result || !data.userInfos) {
      setSignupError(getServerErrorMessage(data.error));
      return;
    }
    dispatch(login(data.userInfos));
    navigation.navigate("TabNavigator", { screen: "Home" });
  };

  const handleSignup = async () => {
    if (isLoading) return;
    const errors: FieldErrors<FieldName> = {
      username: values.username ? undefined : "Choisis un nom d’utilisateur.",
      email: getEmailError(values.email),
      password: values.password ? undefined : "Choisis un mot de passe.",
    };
    setFieldErrors(errors);
    setSignupError("");
    if (hasErrors(errors)) return;

    setIsLoading(true);
    await signup().catch(() => setSignupError(NETWORK_ERROR));
    setIsLoading(false);
  };

  const handleGoToSignin = () => {
    navigation.navigate("Signin", undefined, { pop: true });
  };

  return {
    values,
    setValue,
    fieldErrors,
    signupError,
    isLoading,
    handleSignup,
    handleGoToSignin,
  };
}
