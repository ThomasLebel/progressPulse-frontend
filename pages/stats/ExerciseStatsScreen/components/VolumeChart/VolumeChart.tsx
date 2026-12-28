import { Text, View } from "react-native";
import Card from "../../../../../components/Card";
import LineChart, { ChartReadout, useSelectedPoint } from "../../../../../components/LineChart";
import { formatVolume } from "../../exerciseStatsScreen.service";
import { VolumeChart as VolumeChartData } from "../../ExerciseStatsScreen.types";
import { styles } from "./VolumeChart.styles";

/** Courbe du volume, avec la valeur et la date du point choisi en haut à droite. */
export default function VolumeChart({ chart }: { chart: VolumeChartData }) {
  const { points, startLabel, endLabel } = chart;
  const { index, point, select } = useSelectedPoint(points);

  return (
    <Card style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.title} accessibilityRole="header">
          Volume par séance
        </Text>
        {point && <ChartReadout value={formatVolume(point.value)} date={point.date} />}
      </View>
      <LineChart
        points={points}
        selectedIndex={index}
        onSelect={select}
        formatValue={formatVolume}
        startLabel={startLabel}
        endLabel={endLabel}
        accessibilityLabel="Volume par séance"
      />
    </Card>
  );
}
