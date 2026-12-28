import { Text, View } from "react-native";
import Card from "../../../../../components/Card";
import { formatSet, formatVolume } from "../../exerciseStatsScreen.service";
import { SessionPerformance } from "../../ExerciseStatsScreen.types";
import { styles } from "./SessionTable.styles";

interface SessionTableProps {
  last: SessionPerformance;
  /** Sur la période choisie. Sans elle, il ne reste qu'une colonne. */
  best: SessionPerformance | null;
  isCardio: boolean;
}

/** Dernière et meilleure séance côte à côte, série par série. */
export default function SessionTable({ last, best, isCardio }: SessionTableProps) {
  const columns = [
    { title: "Dernière", performance: last },
    ...(best ? [{ title: "Meilleure", performance: best }] : []),
  ];
  const setCount = Math.max(...columns.map(({ performance }) => performance.sets.length));
  const hasVolume = !isCardio && columns.some(({ performance }) => performance.volume > 0);

  return (
    <Card style={styles.card}>
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.title, styles.firstCell]}>Séance</Text>
        {columns.map(({ title, performance }) => (
          <View key={title} style={styles.cell} accessible>
            <Text style={[styles.title, styles.alignRight]}>{title}</Text>
            <Text style={styles.date}>{performance.date}</Text>
          </View>
        ))}
      </View>
      {Array.from({ length: setCount }, (_, index) => (
        <View key={index} style={styles.row} accessible>
          <Text style={[styles.label, styles.firstCell]}>Série {index + 1}</Text>
          {columns.map(({ title, performance }) => (
            <Text
              key={title}
              style={[styles.value, styles.cell]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {performance.sets[index] ? formatSet(performance.sets[index], isCardio) : "–"}
            </Text>
          ))}
        </View>
      ))}
      {hasVolume && (
        <View style={[styles.row, styles.volumeRow]} accessible>
          <Text style={[styles.label, styles.firstCell]}>Volume</Text>
          {columns.map(({ title, performance }) => (
            <Text
              key={title}
              style={[
                styles.value,
                styles.volume,
                styles.cell,
                performance === best && styles.best,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {formatVolume(performance.volume)}
            </Text>
          ))}
        </View>
      )}
    </Card>
  );
}
