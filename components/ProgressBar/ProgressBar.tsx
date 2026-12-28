import { View } from "react-native";
import { styles } from "./ProgressBar.styles";

interface ProgressBarProps {
  /** De 0 à 1. */
  value: number;
  /** Vert atténué, pour ce qui n'est pas la meilleure valeur. */
  isDim?: boolean;
  isThin?: boolean;
  /** Sans libellé, la barre est ignorée par les lecteurs d'écran : la valeur est écrite à côté. */
  accessibilityLabel?: string;
}

export default function ProgressBar({ value, isDim, isThin, accessibilityLabel }: ProgressBarProps) {
  const percent = Math.round(Math.min(1, Math.max(0, value || 0)) * 100);

  return (
    <View
      style={[styles.track, isThin && styles.thin]}
      accessible={!!accessibilityLabel}
      accessibilityRole={accessibilityLabel ? "progressbar" : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={accessibilityLabel ? { min: 0, max: 100, now: percent } : undefined}
    >
      <View style={[styles.fill, isDim && styles.dim, { width: `${percent}%` }]} />
    </View>
  );
}
