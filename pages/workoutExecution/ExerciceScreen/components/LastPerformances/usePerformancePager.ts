import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollViewInstance,
  useWindowDimensions,
} from "react-native";
import { useReduceMotion } from "../../../../../utils/useReduceMotion";

/** Une page par séance. `index` 0 est la plus récente, affichée tout à droite. */
export function usePerformancePager(count: number) {
  const { width: pageWidth } = useWindowDimensions();
  const isMotionReduced = useReduceMotion();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [index, setIndex] = useState(0);
  // Fixe : une nouvelle valeur ramènerait à la séance la plus récente.
  const [initialOffset] = useState({ x: (count - 1) * pageWidth, y: 0 });

  return {
    index,
    pageWidth,
    scrollRef,
    initialOffset,

    goTo(newIndex: number) {
      setIndex(newIndex);
      scrollRef.current?.scrollTo({
        x: (count - 1 - newIndex) * pageWidth,
        animated: !isMotionReduced,
      });
    },

    onScrollEnd({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) {
      const page = Math.round(nativeEvent.contentOffset.x / pageWidth);
      setIndex(Math.min(Math.max(count - 1 - page, 0), count - 1));
    },
  };
}
