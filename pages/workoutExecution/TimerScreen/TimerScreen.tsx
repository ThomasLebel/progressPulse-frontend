import Feather from "@expo/vector-icons/Feather";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { CountdownCircleTimer } from "react-native-countdown-circle-timer";
import { TimerPickerModal } from "react-native-timer-picker";
import {
  default as FontAwesome,
  default as Icon,
} from "react-native-vector-icons/FontAwesome";
import { useDispatch } from "react-redux";
import Button from "../../../components/LegacyButton";
import { COLORS } from "../../../constants/theme";
import { RootStackParamList } from "../../../models/navigation";
import { addExerciseSet } from "../../../reducers/currentWorkout";
import StepButton from "./components/StepButton";
import StepWheel from "./components/StepWheel";
import { styles } from "./TimerScreen.styles";
import { formatWeight } from "./stepWheel.service";
import { buildSetPayload } from "./timerScreen.service";
import { useCurrentExercise } from "./hooks/useCurrentExercise";
import { usePerformanceInputs } from "./hooks/usePerformanceInputs";
import { useRestTimer } from "./hooks/useRestTimer";
import { StepSign, useStepWheel } from "./hooks/useStepWheel";
import { useTimerSound } from "./hooks/useTimerSound";
import { useWeightStep } from "./hooks/useWeightStep";

type Props = NativeStackScreenProps<RootStackParamList, "timer">;

export default function TimerScreen({ navigation, route }: Props) {
  const { workoutID, exerciseID } = route.params;

  const dispatch = useDispatch();
  const exercise = useCurrentExercise(workoutID, exerciseID);
  const timer = useRestTimer({
    workoutID,
    exerciseID,
    restTime: exercise.restTime,
  });
  const performance = usePerformanceInputs(exercise);
  const sound = useTimerSound();
  const weightStep = useWeightStep(exercise.isCardio);
  const wheel = useStepWheel({
    step: weightStep.value,
    onTap: applyWeightStep,
    onSelect: selectWeightStep,
  });
  const [showPicker, setShowPicker] = useState(false);

  function applyWeightStep(sign: StepSign) {
    performance.changeWeight(sign * weightStep.value);
  }

  /** Applique le pas choisi sur la molette et le garde pour les prochains appuis. */
  function selectWeightStep(sign: StepSign, step: number) {
    performance.changeWeight(sign * step);
    weightStep.change(step);
  }

  /** Enregistre la série, puis passe à la suivante ou revient à la séance. */
  function saveSetAndNavigate() {
    dispatch(
      addExerciseSet(
        buildSetPayload({
          exerciseID,
          weight: performance.weight,
          reps: exercise.isCardio ? 1 : performance.reps,
          minutes: timer.minutes,
          secondes: timer.secondes,
        }),
      ),
    );

    if (exercise.isCardio) {
      navigation.navigate("startWorkout", { workoutID }, { pop: true });
    } else if (exercise.currentSet < exercise.nbSets) {
      navigation.navigate("exercice", { exerciseID, workoutID }, { pop: true });
    } else {
      navigation.navigate("startWorkout", { workoutID }, { pop: true });
      sound.stop();
    }
  }

  function handleSkipTimer() {
    if (!performance.checkValidated()) return;
    timer.stop();
    saveSetAndNavigate();
  }

  // Quand le décompte atteint 0 : son + remise au temps de repos par défaut.
  // Si la saisie était déjà validée, on enregistre la série et on navigue.
  function handleTimerComplete() {
    sound.play();
    timer.reset();
    if (performance.isValidated) saveSetAndNavigate();
  }

  const cardOffset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = Keyboard.addListener(showEvent, (e) => {
      Animated.timing(cardOffset, {
        toValue: -e.endCoordinates.height * 0.75,
        duration: Platform.OS === "ios" ? e.duration : 200,
        useNativeDriver: true,
      }).start();
    });
    const onHide = Keyboard.addListener(hideEvent, (e) => {
      Animated.timing(cardOffset, {
        toValue: 0,
        duration: Platform.OS === "ios" ? e.duration : 200,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      onShow.remove();
      onHide.remove();
    };
  }, [cardOffset]);

  return (
    <>
      <StatusBar barStyle="light-content" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Animated.View
          style={[
            styles.container,
            { transform: [{ translateY: cardOffset }] },
          ]}
        >
          <View style={styles.topContainer}>
            <View style={styles.titleContainer}>
              <Pressable
                style={styles.backButton}
                onPress={() => navigation.goBack()}
                accessibilityLabel="Retour à l'exercice"
              >
                <FontAwesome
                  name={"chevron-left"}
                  size={16}
                  color={COLORS.primary}
                />
              </Pressable>

              <View style={{ flex: 1 }}>
                <View>
                  <Text
                    style={styles.title}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {exercise.name}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.setsContainer}>
              <Text style={styles.nbSets}>
                Série : {exercise.currentSet} / {exercise.nbSets}
              </Text>
            </View>
          </View>
          {/* ── Main Container────────────────────── */}
          <View style={styles.mainContainer}>
            {timer.isVisible ? (
              <View style={styles.countdownContainer}>
                <CountdownCircleTimer
                  key={timer.countdownKey}
                  isPlaying={timer.isPlaying}
                  duration={timer.duration}
                  colors={[
                    COLORS.primary as `#${string}`,
                    "#E57373",
                    "#EF5350",
                    "#C62828",
                  ]}
                  colorsTime={[5, 3, 2, 1]}
                  trailColor={COLORS.cardBackground as `#${string}`}
                  onComplete={handleTimerComplete}
                  updateInterval={1}
                  strokeWidth={5}
                  size={150}
                >
                  {({ remainingTime, color }) => {
                    const mins = Math.floor(remainingTime / 60);
                    const secs = remainingTime % 60;
                    return (
                      <View>
                        <Text style={styles.timerLabel}>Restant</Text>
                        <Text
                          style={{ color, fontSize: 35, textAlign: "center" }}
                        >
                          {mins}:{secs < 10 ? `0${secs}` : secs}
                        </Text>
                      </View>
                    );
                  }}
                </CountdownCircleTimer>
              </View>
            ) : (
              <TouchableOpacity style={styles.timer} onPress={() => setShowPicker(true)}>
                <Text style={styles.textTimer}>
                  {timer.minutes}:{timer.secondes}
                </Text>
              </TouchableOpacity>
            )}
            <View style={styles.btn}>
              {/* Bouton enlever 15 secondes */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={timer.removeTime}
                accessibilityLabel="Enlever 15 secondes"
                accessibilityHint="Enleve 15 secondes au minuteur"
                style={styles.timerTimeButton}
              >
                <Text style={styles.texttimerTimeButton}>-15s</Text>
              </TouchableOpacity>

              {/* Bouton démarrer / arreter minuteur */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={timer.isVisible ? handleSkipTimer : timer.start}
                accessibilityLabel={
                  timer.isVisible ? "Passer le minuteur" : "Démarrer le minuteur"
                }
                accessibilityHint={
                  timer.isVisible
                    ? "Le minuteur va s'arreter"
                    : "Le minuteur va se mettre en route"
                }
                style={styles.timerActionButton}
              >
                <Icon
                  name={timer.isVisible ? "forward" : "play"}
                  size={20}
                  color={COLORS.accent}
                />
              </TouchableOpacity>

              {/* Bouton ajout 15 secondes */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={timer.addTime}
                accessibilityLabel="Ajouter 15 secondes"
                accessibilityHint="Ajoute 15 secondes au minuteur"
                style={styles.timerTimeButton}
              >
                <Text style={styles.texttimerTimeButton}>+15s</Text>
              </TouchableOpacity>
            </View>

            {/* Modale Timer */}

            <TimerPickerModal
              visible={showPicker}
              setIsVisible={setShowPicker}
              onConfirm={(time) => {
                timer.setTime(time);
                setShowPicker(false);
              }}
              modalTitle="Temps de repos"
              confirmButtonText="Valider"
              cancelButtonText="Annuler"
              initialValue={{
                minutes: parseInt(timer.minutes),
                seconds: parseInt(timer.secondes),
              }}
              onCancel={() => setShowPicker(false)}
              closeOnOverlayPress
              hideHours
              styles={{
                theme: "dark",
              }}
              modalProps={{
                overlayOpacity: 0.4,
              }}
            />

            {/* Section Peformance */}

            <View style={styles.perfContainer}>
              {/* Répétitions */}

              {!exercise.isCardio && (
                <View style={styles.inputSection}>
                  <Text style={styles.inputTitle}>Reps :</Text>
                  <View style={styles.inputContainer}>
                    {/* Bouton - */}
                    {!performance.isValidated && (
                      <TouchableOpacity
                        style={styles.perfButton}
                        onPress={performance.removeRep}
                      >
                        <Feather
                          name="minus"
                          size={22}
                          color={COLORS.textPrimary}
                        />
                      </TouchableOpacity>
                    )}

                    {/* Input répétitions */}
                    <TextInput
                      style={performance.isValidated ? styles.inputValidate : styles.input}
                      keyboardType="numeric"
                      placeholder="0"
                      placeholderTextColor={COLORS.textSecondary}
                      value={performance.reps}
                      onChangeText={performance.setReps}
                      editable={!performance.isValidated}
                    />

                    {/* Bouton + */}
                    {!performance.isValidated && (
                      <TouchableOpacity
                        style={styles.perfButton}
                        onPress={performance.addRep}
                      >
                        <Feather
                          name="plus"
                          size={22}
                          color={COLORS.textPrimary}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )}

              {/* Charge */}

              <View style={styles.inputSection}>
                <Text style={styles.inputTitle}>
                  {exercise.isCardio
                    ? "Res / Incl / Vitesse :"
                    : "Charge :"}
                </Text>
                <View style={styles.inputContainer}>
                  {/* Bouton - */}
                  {!performance.isValidated && (
                    <StepButton
                      sign={-1}
                      step={weightStep.value}
                      wheel={wheel}
                      onTap={applyWeightStep}
                      onSelect={selectWeightStep}
                    />
                  )}

                  {/* Input Charge */}
                  <TextInput
                    style={performance.isValidated ? styles.inputValidate : styles.input}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor={COLORS.textSecondary}
                    value={performance.weight}
                    onChangeText={performance.setWeight}
                    editable={!performance.isValidated}
                  />

                  {/* Bouton + */}
                  {!performance.isValidated && (
                    <StepButton
                      sign={1}
                      step={weightStep.value}
                      wheel={wheel}
                      onTap={applyWeightStep}
                      onSelect={selectWeightStep}
                    />
                  )}
                </View>
                {!performance.isValidated && (
                  <Text style={styles.stepLabel}>
                    par {formatWeight(weightStep.value)}
                    {exercise.isCardio ? "" : " kg"}
                  </Text>
                )}
              </View>

              {/* Bouton Validation Input */}
              {performance.hasError && (
                <Text style={styles.errorMessage}>Valide tes performances</Text>
              )}
              <View style={styles.btnContainer}>
                <Button
                  textButton={
                    performance.isValidated ? "Modifier la saisie" : "Valider la saisie"
                  }
                  textColor={"black"}
                  width="60%"
                  height={50}
                  background={COLORS.primary}
                  onPress={performance.isValidated ? performance.edit : performance.validate}
                />
              </View>
            </View>
          </View>

          {/* <View style={styles.inputSection}>
            {!isPerformanceValidated && (
              <LinearGradient
                style={styles.linear}
                colors={[COLORS.cardBackground, COLORS.cardBackground]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              >
                {muscleGroup !== "Cardio" && (
                  <View style={styles.input}>
                    <View style={styles.data}>
                      <Text style={styles.textTitle}>Reps :</Text>
                    </View>
                    <View style={styles.inputContainer}>
                      <TextInput
                        style={styles.input}
                        placeholder="Nombre de répétitions"
                        placeholderTextColor={COLORS.textSecondary}
                        keyboardType="numeric"
                        onChangeText={setReps}
                        value={reps}
                      />
                    </View>
                  </View>
                )}
                <View style={styles.data}>
                  <Text style={styles.textTitle}>
                    {muscleGroup !== "Cardio"
                      ? "Charge :"
                      : "Résistance/Inclinaison"}
                  </Text>
                </View>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder={
                      muscleGroup !== "Cardio"
                        ? "Charge"
                        : "Résistance/Inclinaison"
                    }
                    placeholderTextColor={COLORS.textSecondary}
                    keyboardType="numeric"
                    onChangeText={setWeight}
                    value={weight}
                  />
                </View>
                {emptyFields && (
                  <Text style={styles.errorMessage}>
                    Veuillez remplir tous les champs
                  </Text>
                )}
                <View style={styles.btnContainer}>
                  <Button
                    textButton="Valider la saisie"
                    textColor={"black"}
                    width="60%"
                    height={50}
                    background={COLORS.primary}
                    onPress={addSet}
                  />
                </View>
              </LinearGradient>
            )}

            {isPerformanceValidated && (
              <LinearGradient
                style={styles.linearInput}
                colors={[COLORS.cardBackground, COLORS.cardBackground]}
              >
                <View style={styles.pencil}>
                  <FontAwesome
                    name={"pencil"}
                    size={20}
                    color={COLORS.primary}
                    onPress={updateSet}
                  />
                </View>
                {muscleGroup !== "Cardio" && (
                  <>
                    <View style={styles.dataInput}>
                      <Text style={styles.textTitle}>
                        Répétitions effectuées
                      </Text>
                      <Underline width={60} />
                    </View>
                    <Text style={styles.textInput}>{reps} répétitions</Text>
                  </>
                )}
                <View style={styles.dataInput}>
                  <Text style={styles.textTitle}>
                    {muscleGroup !== "Cardio"
                      ? "Charge de l'exercice"
                      : "Résistance / Inclinaison"}
                  </Text>
                  <Underline width={60} />
                </View>
                <Text style={styles.textInput}>
                  {weight} {muscleGroup !== "Cardio" && "kg"}
                </Text>
              </LinearGradient>
            )}
          </View> */}
        </Animated.View>
      </TouchableWithoutFeedback>
      <StepWheel wheel={wheel} />
    </>
  );
}
