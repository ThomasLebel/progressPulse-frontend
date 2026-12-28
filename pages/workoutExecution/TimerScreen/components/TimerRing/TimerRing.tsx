import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../../../../../constants/theme";
import { TimerState } from "../../../../../reducers/timer/timer.types";
import { formatClock, formatDuration } from "../../../../../utils/format";
import { styles } from "./TimerRing.styles";
import { useRemainingTime } from "./useRemainingTime";

const STROKE = 6;

interface TimerRingProps {
  timer: TimerState;
  size: number;
}

/** Temps restant dans un anneau, plein au départ, qui se vide dans le sens horaire. */
export default function TimerRing({ timer, size }: TimerRingProps) {
  const remaining = useRemainingTime(timer);
  const seconds = Math.ceil(remaining / 1000);
  const fraction = timer.totalTime > 0 ? Math.min(1, remaining / 1000 / timer.totalTime) : 0;

  const center = size / 2;
  const radius = (size - STROKE) / 2;
  const length = 2 * Math.PI * radius;

  return (
    <View
      style={[styles.ring, { width: size, height: size }]}
      accessible
      accessibilityRole="timer"
      accessibilityLabel={`Temps restant : ${formatDuration(seconds)}`}
    >
      <Svg width={size} height={size} style={styles.svg}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={COLORS.surfaceStrong}
          strokeWidth={STROKE}
        />
        {fraction > 0 && (
          <Circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={STROKE}
            strokeDasharray={[length * fraction, length + 1]}
          />
        )}
      </Svg>
      <Text
        style={styles.time}
        numberOfLines={1}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={1}
      >
        {formatClock(seconds)}
      </Text>
    </View>
  );
}
