import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import ActionBar from "../../../components/ActionBar";
import AlertMessage from "../../../components/AlertMessage";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Button from "../../../components/Button";
import IconBadge from "../../../components/IconBadge";
import TextField from "../../../components/TextField";
import { RootStackParamList } from "../../../models/navigation";
import { AuthContent, LoadingOverlay } from "../components";
import { styles } from "./PasswordForgottenScreen.styles";
import { usePasswordForgottenScreen } from "./usePasswordForgottenScreen";

type Props = NativeStackScreenProps<RootStackParamList, "passwordForgotten">;

const DESCRIPTIONS = {
  email: "Un code va t’être envoyé par mail.",
  code: "Saisis le code reçu dans tes mails.",
  password: "Choisis ton nouveau mot de passe.",
};

export default function PasswordForgottenScreen({ navigation }: Props) {
  const {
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
  } = usePasswordForgottenScreen(navigation);
  const bottomBarSpace = useBottomBarSpace();

  if (step === "done") {
    return (
      <AuthContent
        illustrationSize="medium"
        footer={
          <Button
            variant="primary"
            size="sheet"
            icon="chevronDroite"
            label="Retourner à la connexion"
            onPress={handleGoToSignin}
          />
        }
      >
        <View style={styles.done} accessibilityLiveRegion="polite">
          <IconBadge icon="valider" />
          <Text style={[styles.title, styles.centered]} accessibilityRole="header">
            Mot de passe modifié
          </Text>
          <Text style={[styles.description, styles.centered]}>
            Tu peux te reconnecter avec le nouveau.
          </Text>
        </View>
      </AuthContent>
    );
  }

  const actions = {
    email: { label: "Envoyer le code", icon: "chevronDroite", onPress: handleEmail },
    code: { label: "Valider le code", icon: "valider", onPress: handleCode },
    password: { label: "Enregistrer", icon: "valider", onPress: handlePassword },
  } as const;

  return (
    <View style={styles.container}>
      <BottomBarLayout
        renderBar={(blurTarget) => (
          <ActionBar blurTarget={blurTarget} onBack={handleBack} action={actions[step]} />
        )}
      >
        <AuthContent
          illustrationSize="medium"
          bottomSpace={bottomBarSpace}
          footer={!!requestError && <AlertMessage message={requestError} />}
        >
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              Réinitialise ton mot de passe
            </Text>
            <Text style={styles.description}>{DESCRIPTIONS[step]}</Text>
          </View>

          <View style={styles.fields}>
            {step === "email" && (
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
                onSubmitEditing={handleEmail}
              />
            )}
            {step === "code" && (
              <TextField
                label="Code"
                placeholder="Code reçu par mail"
                value={values.code}
                onChangeText={(value) => setValue("code", value)}
                error={fieldErrors.code}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="one-time-code"
                onSubmitEditing={handleCode}
              />
            )}
            {step === "password" && (
              <>
                <TextField
                  label="Nouveau mot de passe"
                  placeholder="Nouveau mot de passe"
                  value={values.password}
                  onChangeText={(value) => setValue("password", value)}
                  error={fieldErrors.password}
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="new-password"
                />
                <TextField
                  label="Confirmation"
                  placeholder="Le même mot de passe"
                  value={values.confirmPassword}
                  onChangeText={(value) => setValue("confirmPassword", value)}
                  error={fieldErrors.confirmPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="new-password"
                  onSubmitEditing={handlePassword}
                />
              </>
            )}
          </View>
        </AuthContent>
      </BottomBarLayout>
      {isLoading && <LoadingOverlay />}
    </View>
  );
}
