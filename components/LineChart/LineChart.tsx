import { useState } from "react";
import { GestureResponderEvent, Text, View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { COLORS } from "../../constants/theme";
import { AXIS_Y, getNearestIndex, placePoints } from "./lineChart.service";
import { styles } from "./LineChart.styles";
import { ChartPoint } from "./useSelectedPoint";

interface LineChartProps {
  /** Du plus ancien au plus récent. */
  points: ChartPoint[];
  /** Voir `useSelectedPoint`. La valeur choisie s'affiche avec `ChartReadout`. */
  selectedIndex: number;
  onSelect: (index: number) => void;
  formatValue: (value: number) => string;
  /** Sous l'axe, à gauche et à droite. */
  startLabel: string;
  endLabel: string;
  /** « Courbe du poids » : les valeurs de début et de fin sont ajoutées. */
  accessibilityLabel: string;
}

/** Évolution d'une valeur. Toucher ou glisser choisit le point le plus proche. */
export default function LineChart({
  points,
  selectedIndex,
  onSelect,
  formatValue,
  startLabel,
  endLabel,
  accessibilityLabel,
}: LineChartProps) {
  const [width, setWidth] = useState(0);

  if (points.length === 0) return null;

  const placed = placePoints(
    points.map((point) => point.value),
    width,
  );
  const first = placed[0];
  const selected = placed[selectedIndex];
  // La première valeur s'écrit du côté où la courbe ne passe pas.
  const isFirstLabelBelow = placed.length > 1 && placed[1].y < first.y;

  function selectAt(event: GestureResponderEvent) {
    const index = getNearestIndex(placed, event.nativeEvent.locationX);
    if (index !== selectedIndex) onSelect(index);
  }

  function selectNeighbor(offset: number) {
    const index = selectedIndex + offset;
    if (index >= 0 && index < points.length) onSelect(index);
  }

  return (
    <View
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={`${accessibilityLabel}, de ${formatValue(points[0].value)} à ${formatValue(points[points.length - 1].value)}`}
      accessibilityValue={{
        text: `${formatValue(points[selectedIndex].value)}, ${points[selectedIndex].date}`,
      }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={({ nativeEvent }) =>
        selectNeighbor(nativeEvent.actionName === "increment" ? 1 : -1)
      }
    >
      {width > 0 && (
        <>
          <Svg width={width} height={AXIS_Y + 1}>
            <Line x1={0} x2={width} y1={AXIS_Y} y2={AXIS_Y} stroke={COLORS.border} />
            <Line
              x1={selected.x}
              x2={selected.x}
              y1={selected.y}
              y2={AXIS_Y}
              stroke={COLORS.borderStrong}
              strokeDasharray="3 4"
            />
            <Path
              d={placed.map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ")}
              fill="none"
              stroke={COLORS.accent}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {placed.map(({ x, y }, index) => (
              <Circle key={index} cx={x} cy={y} r={3.5} fill={COLORS.accent} />
            ))}
            <Circle
              cx={selected.x}
              cy={selected.y}
              r={6}
              fill={COLORS.accent}
              stroke={COLORS.bgMid}
              strokeWidth={3}
            />
          </Svg>
          {placed.length > 1 && (
            <Text
              style={[
                styles.firstValue,
                { left: first.x, top: isFirstLabelBelow ? first.y + 14 : first.y - 24 },
              ]}
            >
              {formatValue(points[0].value)}
            </Text>
          )}
          <View style={styles.dates}>
            <Text style={styles.date}>{startLabel}</Text>
            {points.length > 1 && <Text style={styles.date}>{endLabel}</Text>}
          </View>
          {/* Au-dessus de tout, pour que `locationX` parte toujours du bord du graphique. */}
          <View
            style={styles.touchArea}
            onStartShouldSetResponder={() => true}
            onMoveShouldSetResponder={() => true}
            onResponderGrant={selectAt}
            onResponderMove={selectAt}
          />
        </>
      )}
    </View>
  );
}

/** Valeur et date du point choisi, à placer en haut à droite du graphique. */
export function ChartReadout({ value, date }: { value: string; date: string }) {
  return (
    <View style={styles.readout}>
      <Text style={styles.readoutValue}>{value}</Text>
      <Text style={styles.date}>{date}</Text>
    </View>
  );
}
