import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AlertMessage from "../../../components/AlertMessage";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import { RootStackParamList } from "../../../models/navigation";
import { AuthContent, AuthSwitchLink, LoadingOverlay } from "../components";
import { styles } from "./SigninScreen.styles";
import { useSigninScreen } from "./useSigninScreen";

type Props = NativeStackScreenProps<RootStackParamList, "Signin">;

export default function SigninScreen({ navigation }: Props) {
  const {
    values,
    setValue,
    fieldErrors,
    signinError,
    isLoading,
    handleSignin,
    handleGoToPasswordForgotten,
    handleGoToSignup,
  } = useSigninScreen(navigation);

  return (
    <View style={styles.container}>
      <AuthContent
        illustrationSize="large"
        footer={
          <>
            {!!signinError && <AlertMessage message={signinError} />}
            <Button
              variant="primary"
              size="sheet"
              icon="chevronDroite"
              label="Se connecter"
              onPress={handleSignin}
            />
            <AuthSwitchLink
              question="Pas encore de compte ?"
              label="Inscris-toi"
              onPress={handleGoToSignup}
            />
          </>
        }
      >
        <Text style={styles.title} accessibilityRole="header">
          Atteins tes objectifs avec Progress Pulse
        </Text>
        <View style={styles.fields}>
          <TextField
            label="Email"
            placeholder="alex@exemple.fr"
            value={values.email}
            onChangeText={(value) => setValue("email", value)}
            error={fieldErrors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
          />
          <TextField
            label="Mot de passe"
            placeholder="Ton mot de passe"
            value={values.password}
            onChangeText={(value) => setValue("password", value)}
            error={fieldErrors.password}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="current-password"
            onSubmitEditing={handleSignin}
          />
        </View>
        <Button
          variant="link"
          label="Mot de passe oublié ?"
          onPress={handleGoToPasswordForgotten}
          style={styles.forgotten}
        />
      </AuthContent>
      {isLoading && <LoadingOverlay />}
    </View>
  );
}
