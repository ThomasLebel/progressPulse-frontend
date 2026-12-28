import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  GestureResponderEvent,
  HostInstance,
  Keyboard,
} from "react-native";
import { StepSign } from "../../../../components/Stepper";
import {
  findTouchedIndex,
  getDraggedPosition,
} from "../stepWheel.service";

interface StepWheelParams {
  step: number;
  /** Pas proposés, dont `step`. */
  steps: number[];
  /** Appui court sur − ou +. */
  onTap: (sign: StepSign) => void;
  /** Pas choisi sur la molette. */
  onSelect: (step: number) => void;
}

interface OpenedWheel {
  sign: StepSign;
  /** Centre du bouton dans le calque de la molette. */
  x: number;
  y: number;
}

const LONG_PRESS_DURATION = 350;
/** Le temps que l'écran redescende quand le clavier était ouvert. */
const KEYBOARD_CLOSING_DURATION = 300;
const DRAG_THRESHOLD = 8;
const TAP_TOLERANCE = 40;

/** Molette ouverte par un appui long sur − ou + pour choisir le pas. */
export function useStepWheel({ step, steps, onTap, onSelect }: StepWheelParams) {
  const [opened, setOpened] = useState<OpenedWheel | null>(null);
  const [aimedIndex, setAimedIndex] = useState(0);
  const layerRef = useRef<HostInstance>(null);
  const minusRef = useRef<HostInstance>(null);
  const plusRef = useRef<HostInstance>(null);
  const buttonRefs = { [-1]: minusRef, 1: plusRef };
  const position = useRef(new Animated.Value(0)).current;
  const appearance = useRef(new Animated.Value(0)).current;
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gesture = useRef({
    /** Faux dès que le doigt se lève : l'ouverture en attente est abandonnée. */
    isOpening: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    startPosition: 0,
    position: 0,
    hasMoved: false,
  }).current;

  useEffect(() => cancelLongPress, []);

  function cancelLongPress() {
    gesture.isOpening = false;
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = null;
  }

  function startDrag(x: number) {
    gesture.startX = x;
    gesture.startPosition = gesture.position;
    gesture.hasMoved = false;
  }

  function open(sign: StepSign) {
    // La mesure place la molette sur le bouton, où qu'il soit dans l'écran.
    layerRef.current?.measureInWindow((layerX, layerY) => {
      buttonRefs[sign].current?.measureInWindow((x, y, width, height) => {
        if (!gesture.isOpening) return;
        const index = Math.max(0, steps.indexOf(step));
        gesture.position = index;
        startDrag(gesture.lastX);
        position.setValue(index);
        setAimedIndex(index);
        setOpened({
          sign,
          x: x - layerX + width / 2,
          y: y - layerY + height / 2,
        });

        appearance.setValue(0);
        Animated.timing(appearance, {
          toValue: 1,
          duration: 160,
          useNativeDriver: true,
        }).start();
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      });
    });
  }

  /** Attend que l'écran redescende si le clavier était ouvert : sa place serait fausse. */
  function openAfter(delay: number, sign: StepSign) {
    const isKeyboardOpen = Keyboard.isVisible();
    if (isKeyboardOpen) Keyboard.dismiss();
    cancelLongPress();
    gesture.isOpening = true;
    longPressTimer.current = setTimeout(
      () => open(sign),
      isKeyboardOpen ? delay + KEYBOARD_CLOSING_DURATION : delay,
    );
  }

  function drag(x: number) {
    gesture.lastX = x;
    if (!opened) return;

    const dragX = x - gesture.startX;
    if (!gesture.hasMoved && Math.abs(dragX) < DRAG_THRESHOLD) return;
    gesture.hasMoved = true;

    gesture.position = getDraggedPosition(
      gesture.startPosition,
      dragX,
      steps.length - 1,
    );
    position.setValue(gesture.position);

    const index = Math.round(gesture.position);
    if (index !== aimedIndex) {
      setAimedIndex(index);
      Haptics.selectionAsync();
    }
  }

  function close() {
    cancelLongPress();
    setOpened(null);
  }

  function select(index: number) {
    onSelect(steps[index]);
    close();
  }

  return {
    steps,
    opened,
    aimedIndex,
    layerRef,
    buttonRefs,
    position,
    appearance,
    close,

    tap: onTap,
    selectStep: onSelect,

    /** « par 2,5 kg » : le même choix, sans appui long. */
    openFromLabel: () => openAfter(0, 1),

    pressButton(event: GestureResponderEvent, sign: StepSign) {
      gesture.startX = event.nativeEvent.pageX;
      gesture.startY = event.nativeEvent.pageY;
      gesture.lastX = event.nativeEvent.pageX;
      openAfter(LONG_PRESS_DURATION, sign);
    },

    moveFinger(event: GestureResponderEvent) {
      drag(event.nativeEvent.pageX);
    },

    /** Applique le pas visé, ou laisse la molette ouverte si le doigt n'a pas glissé. */
    releaseButton(event: GestureResponderEvent, sign: StepSign) {
      const { pageX, pageY } = event.nativeEvent;
      cancelLongPress();

      if (opened) {
        if (gesture.hasMoved) select(Math.round(gesture.position));
        return;
      }
      const distance = Math.hypot(
        pageX - gesture.startX,
        pageY - gesture.startY,
      );
      if (distance < TAP_TOLERANCE) onTap(sign);
    },

    /** Molette restée ouverte : le doigt se pose n'importe où sur l'écran. */
    pressLayer(event: GestureResponderEvent) {
      startDrag(event.nativeEvent.pageX);
    },

    /** Molette restée ouverte : applique le pas glissé ou touché, sinon ferme. */
    releaseLayer(event: GestureResponderEvent) {
      if (!opened) return;
      if (gesture.hasMoved) {
        select(Math.round(gesture.position));
        return;
      }

      const { pageX, pageY } = event.nativeEvent;
      layerRef.current?.measureInWindow((layerX, layerY) => {
        const index = findTouchedIndex(
          pageX - layerX - opened.x,
          pageY - layerY - opened.y,
          gesture.position,
          steps,
        );
        if (index === null) close();
        else select(index);
      });
    },
  };
}

export type StepWheelController = ReturnType<typeof useStepWheel>;
