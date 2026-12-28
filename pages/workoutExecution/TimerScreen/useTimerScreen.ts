import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useCallback, useEffect, useRef } from "react";
import { BackHandler } from "react-native";
import { useDispatch } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { addExerciseSet } from "../../../reducers/currentWorkout";
import { useCurrentExercise } from "./hooks/useCurrentExercise";
import { usePerformanceInputs } from "./hooks/usePerformanceInputs";
import { useRestTimer } from "./hooks/useRestTimer";
import { useStepWheel } from "./hooks/useStepWheel";
import { useTimerEnd } from "./hooks/useTimerEnd";
import { useTimerSound } from "./hooks/useTimerSound";
import { useWeightStep } from "./hooks/useWeightStep";
import { buildSetPayload, getStartLabel, getSubtitle, isTimerActive } from "./timerScreen.service";

type Props = NativeStackScreenProps<RootStackParamList, "timer">;

/** Saisie d'une série, enregistrement, puis repos jusqu'à la série suivante. */
export function useTimerScreen({ navigation, route }: Props) {
  const { workoutID, exerciseID } = route.params;
  const dispatch = useDispatch();
  const exercise = useCurrentExercise(workoutID, exerciseID);
  const { isCardio, goalTime, goalWeight, nbSets, doneSets } = exercise;
  const timer = useRestTimer({ workoutID, exerciseID, isCardio, goalTime });
  const performance = usePerformanceInputs(exercise);
  const sound = useTimerSound();
  const weightStep = useWeightStep(exercise.selected, isCardio);
  const wheel = useStepWheel({
    step: weightStep.value,
    steps: weightStep.choices,
    onTap: (sign) => performance.moveWeight(sign, weightStep.value),
    onSelect: weightStep.change,
  });

  const { savedSet } = timer.state;
  const isSaved = savedSet !== null;
  // Pendant le repos, l'écran reste sur la série qui vient d'être enregistrée.
  const setNumber = savedSet ?? doneSets + 1;
  const isLastSet = setNumber >= nbSets;

  /** Lit l'état à jour : deux appuis rapprochés n'enregistrent qu'une série. */
  function saveSet() {
    if (timer.getLatest()?.savedSet) return;
    dispatch(
      addExerciseSet(
        buildSetPayload({
          exerciseID,
          isCardio,
          weight: performance.weight,
          reps: performance.reps,
          restTime: timer.state.restTime,
        }),
      ),
    );
    timer.markSaved(setNumber);
  }

  function goToSession(finishedExerciseID?: string) {
    navigation.popTo("startWorkout", { workoutID, finishedExerciseID });
  }

  /** `finish` garde la série marquée comme enregistrée le temps de quitter l'écran. */
  function leaveSet() {
    timer.finish();
    if (isCardio || isLastSet) goToSession(exerciseID);
    else navigation.popTo("exercice", { exerciseID, workoutID });
  }

  function validate() {
    sound.stop();
    saveSet();
    if (isCardio || timer.state.restTime === 0) leaveSet();
    else timer.start();
  }

  function goToNextSet() {
    sound.stop();
    saveSet();
    leaveSet();
  }

  function goBack() {
    // L'exercice est terminé : son écran proposerait une série de trop.
    if (isSaved && isLastSet) goToSession(exerciseID);
    else navigation.goBack();
  }

  useTimerEnd(timer.state.endsAt, () => {
    sound.play();
    if (isSaved) leaveSet();
    else timer.finish();
  });

  /** Garde le décompte commencé, sinon prépare la série à faire. */
  function openSet() {
    const latest = timer.getLatest();
    if (latest && isTimerActive(latest, doneSets, Date.now())) return;
    timer.init();
    if (doneSets >= nbSets) goToSession(exerciseID);
  }

  function handleBackButton() {
    if (wheel.opened) wheel.close();
    else goBack();
    return true;
  }

  const latest = useRef({ openSet, handleBackButton });
  useEffect(() => {
    latest.current = { openSet, handleBackButton };
  });
  useFocusEffect(
    useCallback(() => {
      latest.current.openSet();
      const subscription = BackHandler.addEventListener("hardwareBackPress", () =>
        latest.current.handleBackButton(),
      );
      return () => subscription.remove();
    }, []),
  );

  return {
    name: exercise.name,
    subtitle: getSubtitle({ isCardio, goalTime, goalWeight, setNumber, nbSets, isSaved }),
    isCardio,
    isSaved,

    timer,
    startLabel: getStartLabel(timer.state),
    toggleTimer: () => {
      sound.stop();
      if (timer.isRunning) timer.pause();
      else timer.start();
    },
    performance,
    weightStep,
    wheel,

    validate,
    nextLabel: isLastSet ? "Terminer l'exercice" : "Série suivante",
    goToNextSet,
    goBack,
  };
}
