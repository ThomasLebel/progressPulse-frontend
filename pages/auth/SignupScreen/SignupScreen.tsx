import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import AlertMessage from "../../../components/AlertMessage";
import Button from "../../../components/Button";
import TextField from "../../../components/TextField";
import { RootStackParamList } from "../../../models/navigation";
import { AuthContent, AuthSwitchLink, LoadingOverlay } from "../components";
import { styles } from "./SignupScreen.styles";
import { useSignupScreen } from "./useSignupScreen";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const { values, setValue, fieldErrors, signupError, isLoading, handleSignup, handleGoToSignin } =
    useSignupScreen(navigation);

  return (
    <View style={styles.container}>
      <AuthContent
        illustrationSize="small"
        footer={
          <>
            {!!signupError && <AlertMessage message={signupError} />}
            <Button
              variant="primary"
              size="sheet"
              icon="chevronDroite"
              label="S'inscrire"
              onPress={handleSignup}
            />
            <AuthSwitchLink
              question="Déjà un compte ?"
              label="Connecte-toi"
              onPress={handleGoToSignin}
            />
          </>
        }
      >
        <Text style={styles.title} accessibilityRole="header">
          Commence ton aventure avec Progress Pulse
        </Text>
        <View style={styles.fields}>
          <TextField
            label="Nom d'utilisateur"
            placeholder="Alex"
            value={values.username}
            onChangeText={(value) => setValue("username", value)}
            error={fieldErrors.username}
            autoComplete="username-new"
          />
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
            placeholder="Choisis un mot de passe"
            value={values.password}
            onChangeText={(value) => setValue("password", value)}
            error={fieldErrors.password}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            onSubmitEditing={handleSignup}
          />
        </View>
      </AuthContent>
      {isLoading && <LoadingOverlay />}
    </View>
  );
}
