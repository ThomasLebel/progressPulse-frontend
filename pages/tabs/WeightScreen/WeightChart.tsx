import { Text, View } from "react-native";
import Card from "../../../components/Card";
import LineChart, { ChartReadout, useSelectedPoint } from "../../../components/LineChart";
import { WeightEntry } from "../../../shared/types";
import { formatKilos } from "../../../utils/format";
import { getWeightChartPoints } from "./weight.service";
import { styles } from "./WeightScreen.styles";

/** Courbe des dernières pesées, avec la valeur du point choisi en haut à droite. */
export default function WeightChart({ weights }: { weights: WeightEntry[] }) {
  const points = getWeightChartPoints(weights);
  const selected = useSelectedPoint(points);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Évolution
        </Text>
        {selected.point && (
          <ChartReadout value={formatKilos(selected.point.value)} date={selected.point.date} />
        )}
      </View>
      <Card style={styles.chart}>
        <LineChart
          points={points}
          selectedIndex={selected.index}
          onSelect={selected.select}
          formatValue={formatKilos}
          startLabel={points[0].date}
          endLabel={points[points.length - 1].date}
          accessibilityLabel="Courbe du poids"
        />
      </Card>
    </View>
  );
}
