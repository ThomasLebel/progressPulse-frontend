import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../../../components/Button";
import Loader from "../../../components/Loader";
import ProgressBar from "../../../components/ProgressBar";
import {
  BACKGROUND_GRADIENT,
  BACKGROUND_GRADIENT_LOCATIONS,
  SPACING,
} from "../../../constants/theme";
import { styles } from "./ExerciseSetupScreen.styles";
import { getSetupMessage } from "./exerciseSetupScreen.service";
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
  const { done, total, ratio } = useSetupProgress();
  const isTakingLong = useIsTakingLong();
  const insets = useSafeAreaInsets();
  useBlockBackButton();

  return (
    <View style={styles.container} accessibilityViewIsModal>
      <LinearGradient
        colors={BACKGROUND_GRADIENT}
        locations={BACKGROUND_GRADIENT_LOCATIONS}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top,
            paddingBottom: Math.max(SPACING.s34, insets.bottom + SPACING.s10),
          },
        ]}
      >
        <View style={styles.top} />
        <View style={styles.content}>
          <Image
            style={styles.logo}
            source={require("../../../assets/illustrations/LogoV2.png")}
          />
          <Text style={styles.title} accessibilityRole="header">
            Préparation de tes exercices
          </Text>
          <Text style={styles.description}>
            On enregistre les démonstrations sur ton téléphone pour que tu puisses t’entraîner même
            sans réseau.
          </Text>

          {total > 0 ? (
            <View style={styles.progress}>
              <ProgressBar value={ratio} accessibilityLabel="Exercices prêts" />
              <Text style={styles.progressText}>
                {done} / {total}
              </Text>
            </View>
          ) : (
            !hasFailed && (
              <View style={styles.loader}>
                <Loader />
              </View>
            )
          )}

          <Text style={styles.message} accessibilityLiveRegion="polite">
            {getSetupMessage({ hasFailed, isTakingLong, done, total })}
          </Text>
        </View>

        <View style={styles.actions}>
          {hasFailed && (
            <Button
              variant="primary"
              size="sheet"
              icon="chevronDroite"
              label="Réessayer"
              onPress={onRetry}
            />
          )}
          {(hasFailed || isTakingLong) && (
            <Button
              variant="secondary"
              size="sheet"
              label="Continuer quand même"
              onPress={onSkip}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
