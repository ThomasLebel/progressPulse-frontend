import { Text, useWindowDimensions, View } from "react-native";
import Card from "../Card";
import { styles } from "./Metrics.styles";

interface Metric {
  label: string;
  value: string;
}

/** Bandeau de chiffres clés, à poser dans une `Card`. */
export default function Metrics({ metrics }: { metrics: Metric[] }) {
  const isNarrow = useWindowDimensions().width < 360;

  return (
    <View style={styles.row}>
      {metrics.map(({ label, value }, index) => (
        <View
          key={label}
          style={[styles.metric, isNarrow && styles.metricNarrow, index > 0 && styles.divider]}
          accessible
        >
          <Text style={styles.label} numberOfLines={1}>
            {label}
          </Text>
          <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
            {value}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Tuile d'un total, à placer dans une rangée. */
export function StatTile({ label, value }: Metric) {
  return (
    <Card style={styles.tile}>
      <View accessible>
        <Text style={styles.stat} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </Card>
  );
}
