import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import Button from "../../../components/LegacyButton";
import Loader from "../../../components/Loader";
import { BACKGROUND_GRADIENT, COLORS } from "../../../constants/theme";
import { styles } from "./ExerciseSetupScreen.styles";
import { getFailureMessage } from "./exerciseSetupScreen.service";
import { useBlockBackButton } from "./hooks/useBlockBackButton";
import { useIsTakingLong } from "./hooks/useIsTakingLong";
import { useSetupProgress } from "./hooks/useSetupProgress";

interface ExerciseSetupScreenProps {
  hasFailed: boolean;
  onRetry: () => void;
  onSkip: () => void;
}

export default function ExerciseSetupScreen({
  hasFailed,
  onRetry,
  onSkip,
}: ExerciseSetupScreenProps) {
  const progress = useSetupProgress();
  const isTakingLong = useIsTakingLong();
  useBlockBackButton();

  return (
    <View style={styles.container} accessibilityViewIsModal>
      <LinearGradient
        colors={BACKGROUND_GRADIENT}
        style={styles.background}
      />

      <Image
        style={styles.logo}
        source={require("../../../assets/illustrations/LogoV2.png")}
      />
      <Text style={styles.title} accessibilityRole="header">
        Préparation de tes exercices
      </Text>
      <Text style={styles.description}>
        On enregistre les démonstrations sur ton téléphone pour que tu puisses
        t'entraîner même sans réseau.
      </Text>

      <View style={styles.progressContainer}>
        {progress.total > 0 ? (
          <>
            <View
              style={styles.progressTrack}
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel="Exercices prêts"
              accessibilityValue={{
                min: 0,
                max: progress.total,
                now: progress.done,
              }}
            >
              <View
                style={[
                  styles.progressBar,
                  { width: `${progress.ratio * 100}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {progress.done}/{progress.total}
            </Text>
          </>
        ) : (
          !hasFailed && <Loader />
        )}
      </View>

      <View style={styles.footer}>
        {hasFailed ? (
          <>
            <Text style={styles.errorMessage} accessibilityLiveRegion="polite">
              {getFailureMessage(progress.done, progress.total)}
            </Text>
            <Button
              textButton="Réessayer"
              textColor={COLORS.background}
              width="100%"
              background={COLORS.primary}
              onPress={onRetry}
              accessibilityLabel="Réessayer"
            />
          </>
        ) : (
          <Text style={styles.hint} accessibilityLiveRegion="polite">
            {isTakingLong
              ? "Ça prend un peu de temps. Tu peux commencer maintenant, le reste arrivera en arrière-plan."
              : "Garde l'app ouverte, c'est à faire une seule fois."}
          </Text>
        )}
        {(hasFailed || isTakingLong) && (
          <Button
            textButton="Continuer quand même"
            textColor={COLORS.textPrimary}
            width="100%"
            borderWidth={1}
            borderColor={COLORS.borderSubtle}
            onPress={onSkip}
            accessibilityLabel="Continuer quand même"
            accessibilityHint="Ouvre l'app, les images manquantes seront téléchargées plus tard"
          />
        )}
      </View>
    </View>
  );
}
