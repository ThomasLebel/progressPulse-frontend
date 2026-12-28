import { Text, View } from "react-native";
import ProgressBar from "../ProgressBar";
import { styles } from "./MonthBars.styles";

interface MonthBarsProps {
  /** Mois, semaines ou années. */
  bars: { label: string; value: number }[];
}

/** Séances par période, en barres horizontales. La meilleure est en vert vif. */
export default function MonthBars({ bars }: MonthBarsProps) {
  const best = Math.max(...bars.map(({ value }) => value), 0);
  // Même largeur pour toutes les valeurs, sinon les barres n'ont plus la même échelle.
  const valueWidth = Math.max(18, String(best).length * 9);

  return (
    <View style={styles.list}>
      {bars.map(({ label, value }) => (
        <View key={label} style={styles.row} accessible>
          <Text style={styles.label} numberOfLines={1}>
            {label}
          </Text>
          <View style={styles.bar}>
            <ProgressBar value={best > 0 ? value / best : 0} isDim={value < best} />
          </View>
          <Text style={[styles.value, { width: valueWidth }]}>{value}</Text>
        </View>
      ))}
    </View>
  );
}
