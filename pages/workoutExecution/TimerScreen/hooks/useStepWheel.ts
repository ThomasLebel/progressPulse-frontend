import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  GestureResponderEvent,
  HostInstance,
  Keyboard,
} from "react-native";

import {
  findTouchedIndex,
  getDraggedPosition,
  STEPS,
} from "../stepWheel.service";

/** 1 pour le bouton +, -1 pour le bouton −. */
export type StepSign = 1 | -1;

interface StepWheelParams {
  step: number;
  /** Appui court sur − ou +. */
  onTap: (sign: StepSign) => void;
  /** Pas choisi sur la molette. */
  onSelect: (sign: StepSign, step: number) => void;
}

interface OpenedWheel {
  sign: StepSign;
  /** Centre du bouton dans le calque de la molette. */
  x: number;
  y: number;
}

const LONG_PRESS_DURATION = 250;
/** Le temps que l'écran redescende quand le clavier était ouvert. */
const KEYBOARD_CLOSING_DURATION = 300;
const DRAG_THRESHOLD = 8;
const TAP_TOLERANCE = 40;

/** Molette ouverte par un appui long sur − ou + pour choisir le pas. */
export function useStepWheel({ step, onTap, onSelect }: StepWheelParams) {
  const [opened, setOpened] = useState<OpenedWheel | null>(null);
  const [aimedIndex, setAimedIndex] = useState(0);
  const layerRef = useRef<HostInstance>(null);
  const position = useRef(new Animated.Value(0)).current;
  const appearance = useRef(new Animated.Value(0)).current;
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gesture = useRef({
    isPressed: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    startPosition: 0,
    position: 0,
    hasMoved: false,
  }).current;

  useEffect(() => cancelLongPress, []);

  function cancelLongPress() {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = null;
  }

  function startDrag(x: number) {
    gesture.startX = x;
    gesture.startPosition = gesture.position;
    gesture.hasMoved = false;
  }

  function open(sign: StepSign, button: HostInstance | null) {
    // La mesure place la molette sur le bouton, où qu'il soit dans l'écran.
    layerRef.current?.measureInWindow((layerX, layerY) => {
      button?.measureInWindow((x, y, width, height) => {
        if (!gesture.isPressed) return;

        const index = Math.max(0, STEPS.indexOf(step));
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

  function drag(x: number) {
    gesture.lastX = x;
    if (!opened) return;

    const dragX = x - gesture.startX;
    if (!gesture.hasMoved && Math.abs(dragX) < DRAG_THRESHOLD) return;
    gesture.hasMoved = true;

    gesture.position = getDraggedPosition(gesture.startPosition, dragX);
    position.setValue(gesture.position);

    const index = Math.round(gesture.position);
    if (index !== aimedIndex) {
      setAimedIndex(index);
      Haptics.selectionAsync();
    }
  }

  function close() {
    gesture.isPressed = false;
    cancelLongPress();
    setOpened(null);
  }

  function select(index: number) {
    if (opened) onSelect(opened.sign, STEPS[index]);
    close();
  }

  return {
    opened,
    aimedIndex,
    layerRef,
    position,
    appearance,
    close,

    pressButton(
      event: GestureResponderEvent,
      sign: StepSign,
      button: HostInstance | null,
    ) {
      const isKeyboardOpen = Keyboard.isVisible();
      if (isKeyboardOpen) Keyboard.dismiss();

      gesture.isPressed = true;
      gesture.startX = event.nativeEvent.pageX;
      gesture.startY = event.nativeEvent.pageY;
      gesture.lastX = event.nativeEvent.pageX;

      cancelLongPress();
      longPressTimer.current = setTimeout(
        () => open(sign, button),
        isKeyboardOpen
          ? LONG_PRESS_DURATION + KEYBOARD_CLOSING_DURATION
          : LONG_PRESS_DURATION,
      );
    },

    moveFinger(event: GestureResponderEvent) {
      drag(event.nativeEvent.pageX);
    },

    /** Applique le pas visé, ou laisse la molette ouverte si le doigt n'a pas glissé. */
    releaseButton(event: GestureResponderEvent, sign: StepSign) {
      const { pageX, pageY } = event.nativeEvent;
      gesture.isPressed = false;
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
        );
        if (index === null) close();
        else select(index);
      });
    },
  };
}

export type StepWheelController = ReturnType<typeof useStepWheel>;
