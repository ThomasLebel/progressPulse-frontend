import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Button from "../../../components/Button";
import Card from "../../../components/Card";
import IconButton from "../../../components/IconButton";
import Stepper from "../../../components/Stepper";
import { SIZES, SPACING } from "../../../constants/theme";
import { RootStackParamList } from "../../../models/navigation";
import { formatDecimal, formatDuration } from "../../../utils/format";
import StepButton from "./components/StepButton";
import StepWheel from "./components/StepWheel";
import TimerRing from "./components/TimerRing";
import { REPS_LIMITS, WEIGHT_LIMITS } from "./hooks/usePerformanceInputs";
import { CARDIO_LIMITS } from "./timerScreen.service";
import { RING_GAP, styles } from "./TimerScreen.styles";
import { useTimerScreen } from "./useTimerScreen";

type Props = NativeStackScreenProps<RootStackParamList, "timer">;

export default function TimerScreen(props: Props) {
  const screen = useTimerScreen(props);
  const { timer, performance, weightStep, wheel, isCardio, isSaved } = screen;
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const paddingBottom = useBottomBarSpace();

  const ringSpace = width - 2 * (SPACING.s22 + SIZES.touch + RING_GAP);
  const stepUnit = isCardio ? "" : " kg";
  const stepDuration = formatDuration(timer.step);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <BottomBarLayout
        renderBar={(blurTarget) => (
          <ActionBar
            blurTarget={blurTarget}
            onBack={screen.goBack}
            action={
              isSaved
                ? undefined
                : { label: "Valider la saisie", icon: "valider", onPress: screen.validate }
            }
          />
        )}
      >
        <KeyboardAvoidingView
          behavior="padding"
          enabled={Platform.OS === "android"}
          style={styles.container}
        >
          <ScrollView
            style={{ marginTop: top }}
            contentContainerStyle={[styles.content, { paddingBottom }]}
            automaticallyAdjustKeyboardInsets
            keyboardShouldPersistTaps="handled"
            scrollEnabled={!wheel.opened}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <Text style={styles.title} numberOfLines={2} accessibilityRole="header">
                {screen.name}
              </Text>
              <Text style={styles.subtitle}>{screen.subtitle}</Text>
            </View>

            <View style={styles.ringRow}>
              <IconButton
                text={`−${timer.step}`}
                accessibilityLabel={`Retirer ${stepDuration}`}
                onPress={() => timer.adjust(-timer.step)}
              />
              <TimerRing timer={timer.state} size={Math.min(SIZES.ring, ringSpace)} />
              <IconButton
                text={`+${timer.step}`}
                accessibilityLabel={`Ajouter ${stepDuration}`}
                onPress={() => timer.adjust(timer.step)}
              />
            </View>

            <View style={[styles.timerActions, width < 360 && styles.timerActionsNarrow]}>
              <Button
                variant="soft"
                label={screen.startLabel}
                icon={timer.isRunning ? undefined : "play"}
                isDisabled={timer.state.restTime === 0}
                style={styles.toggle}
                onPress={screen.toggleTimer}
              />
              {!isCardio && (
                <Button
                  variant="soft"
                  label={screen.nextLabel}
                  icon="serieSuivante"
                  iconPosition="right"
                  style={styles.next}
                  onPress={screen.goToNextSet}
                />
              )}
            </View>

            <Card style={styles.card}>
              {isCardio ? (
                <Stepper
                  label="Durée, min"
                  size="large"
                  kind="integer"
                  step={1}
                  min={1}
                  max={CARDIO_LIMITS.max / 60}
                  value={timer.state.restTime / 60}
                  onChange={(minutes) => timer.setRestTime(minutes * 60)}
                  isDisabled={isSaved}
                />
              ) : (
                <Stepper
                  label="Répétitions"
                  size="large"
                  kind="integer"
                  step={1}
                  {...REPS_LIMITS}
                  value={performance.reps}
                  onChange={performance.setReps}
                  isDisabled={isSaved}
                />
              )}
              <View>
                <Stepper
                  label={isCardio ? "Résistance" : "Charge, kg"}
                  size="large"
                  kind="decimal"
                  step={weightStep.value}
                  {...WEIGHT_LIMITS}
                  value={performance.weight}
                  onChange={performance.setWeight}
                  isDisabled={isSaved}
                  renderButton={(sign) => (
                    <StepButton
                      sign={sign}
                      name={isCardio ? "la résistance" : "la charge"}
                      unit={stepUnit}
                      step={weightStep.value}
                      wheel={wheel}
                      isDisabled={isSaved}
                    />
                  )}
                />
                <Pressable
                  style={styles.step}
                  onPress={wheel.openFromLabel}
                  disabled={isSaved}
                  accessibilityRole="button"
                  accessibilityLabel={`Changer le pas de ${isCardio ? "la résistance" : "la charge"}, ${formatDecimal(weightStep.value)}${stepUnit}`}
                >
                  <Text style={styles.stepText}>
                    par {formatDecimal(weightStep.value)}
                    {stepUnit}
                  </Text>
                </Pressable>
              </View>
            </Card>
          </ScrollView>
        </KeyboardAvoidingView>
      </BottomBarLayout>
      <StepWheel wheel={wheel} hasUnit={!isCardio} />
    </>
  );
}
