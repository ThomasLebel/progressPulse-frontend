import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  PanResponder,
  useWindowDimensions,
} from "react-native";
import { useReduceMotion } from "../../utils/useReduceMotion";

const DURATION = 260;
/** Au-delà de cette distance ou de cette vitesse, relâcher ferme la popup. */
const CLOSE_DISTANCE = 90;
const CLOSE_VELOCITY = 0.8;

interface SheetMotionOptions {
  isOpen: boolean;
  isDismissable: boolean;
  onClose: () => void;
}

/** Montée, descente et geste de fermeture. La popup reste montée jusqu'à la fin de sa descente. */
export function useSheetMotion({ isOpen, isDismissable, onClose }: SheetMotionOptions) {
  const { height: windowHeight } = useWindowDimensions();
  const isMotionReduced = useReduceMotion();
  const duration = isMotionReduced ? 0 : DURATION;

  const [isMounted, setIsMounted] = useState(isOpen);
  if (isOpen && !isMounted) setIsMounted(true);

  const translateY = useRef(new Animated.Value(windowHeight)).current;
  const scrimOpacity = useRef(new Animated.Value(0)).current;
  /** Hauteur de la popup, inconnue tant qu'elle n'a pas été affichée. */
  const sheetHeight = useRef<number | null>(null);

  function animate(toOffset: number, toOpacity: number, onEnd?: () => void) {
    const easing = Easing.out(Easing.cubic);
    Animated.parallel([
      Animated.timing(translateY, { toValue: toOffset, duration, easing, useNativeDriver: true }),
      Animated.timing(scrimOpacity, { toValue: toOpacity, duration, easing, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished) onEnd?.();
    });
  }

  useEffect(() => {
    if (!isMounted) return;
    if (isOpen) {
      // À la première ouverture, c'est onLayout qui lance la montée.
      if (sheetHeight.current !== null) animate(0, 1);
      return;
    }
    animate(sheetHeight.current ?? windowHeight, 0, () => {
      sheetHeight.current = null;
      translateY.setValue(windowHeight);
      setIsMounted(false);
    });
  }, [isOpen]);

  function onLayout(event: LayoutChangeEvent) {
    const isFirstLayout = sheetHeight.current === null;
    sheetHeight.current = event.nativeEvent.layout.height;
    if (!isFirstLayout || !isOpen) return;
    translateY.setValue(sheetHeight.current);
    animate(0, 1);
  }

  // Le geste garde le même PanResponder d'un rendu à l'autre : il lit les valeurs à jour ici.
  const latest = useRef({ isDismissable, onClose, animate });
  useEffect(() => {
    latest.current = { isDismissable, onClose, animate };
  });

  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        latest.current.isDismissable && dy > 10 && dy > Math.abs(dx) * 1.5,
      onPanResponderMove: (_, { dy }) => translateY.setValue(Math.max(0, dy)),
      onPanResponderRelease: (_, { dy, vy }) => {
        const shouldClose = dy > CLOSE_DISTANCE || (dy > 0 && vy > CLOSE_VELOCITY);
        if (shouldClose && latest.current.isDismissable) latest.current.onClose();
        else latest.current.animate(0, 1);
      },
      onPanResponderTerminate: () => latest.current.animate(0, 1),
    }),
  );

  return {
    isMounted,
    translateY,
    scrimOpacity,
    onLayout,
    panHandlers: panResponder.panHandlers,
  };
}
