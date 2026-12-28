import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootState } from "../../../reducers/store.types";
import { login } from "../../../reducers/user";
import { addAllUserWorkouts } from "../../../reducers/workouts";
import { addAllWorkoutsHistory } from "../../../reducers/workoutsHistory";
import { RootStackParamList } from "../../../models/navigation";
import {
  FieldErrors,
  getEmailError,
  hasErrors,
  NETWORK_ERROR,
  withTimeout,
} from "../auth.service";
import { getServerErrorMessage } from "../../../utils/serverError";
import { signinUser, fetchUserWorkouts, fetchUserHistory } from "./signin.api";

type SigninNavigation = NativeStackNavigationProp<RootStackParamList, "Signin">;
type FieldName = "email" | "password";

export function useSigninScreen(navigation: SigninNavigation) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user.value);

  const [values, setValues] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<FieldName>>({});
  const [signinError, setSigninError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user.token) {
      navigation.navigate("TabNavigator", { screen: "Home" });
    }
  }, []);

  const setValue = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setSigninError("");
  };

  const signin = async () => {
    const { result, userInfos, error } = await withTimeout(signinUser(values.email, values.password));
    if (!result || !userInfos) {
      setSigninError(getServerErrorMessage(error));
      return;
    }

    // Tout est chargé avant de connecter : une coupure ne laisse pas un compte sans ses séances.
    const { userWorkouts } = await withTimeout(fetchUserWorkouts(userInfos.token));
    const { histories } = await withTimeout(fetchUserHistory(userInfos.token));

    dispatch(login(userInfos));
    if (userWorkouts) dispatch(addAllUserWorkouts(userWorkouts));
    dispatch(addAllWorkoutsHistory(histories ?? []));
    navigation.navigate("TabNavigator", { screen: "Home" });
  };

  const handleSignin = async () => {
    if (isLoading) return;
    const errors: FieldErrors<FieldName> = {
      email: getEmailError(values.email),
      password: values.password ? undefined : "Saisis ton mot de passe.",
    };
    setFieldErrors(errors);
    setSigninError("");
    if (hasErrors(errors)) return;

    setIsLoading(true);
    await signin().catch(() => setSigninError(NETWORK_ERROR));
    setIsLoading(false);
  };

  const handleGoToPasswordForgotten = () => {
    navigation.navigate("passwordForgotten");
  };

  const handleGoToSignup = () => {
    navigation.navigate("Signup");
  };

  return {
    values,
    setValue,
    fieldErrors,
    signinError,
    isLoading,
    handleSignin,
    handleGoToPasswordForgotten,
    handleGoToSignup,
  };
}
