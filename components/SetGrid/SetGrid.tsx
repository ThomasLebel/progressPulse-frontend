import { Text, View } from "react-native";
import { formatDecimal } from "../../utils/format";
import { styles } from "./SetGrid.styles";

interface SetGridProps {
  /** L'unité n'est pas répétée : la donner dans le titre au-dessus. */
  sets: { reps: number; weight: number }[];
}

/** Séries déjà faites, quatre par ligne. */
export default function SetGrid({ sets }: SetGridProps) {
  return (
    <View style={styles.grid}>
      {sets.map(({ reps, weight }, index) => (
        <View key={index} style={styles.set} accessible>
          <Text style={styles.label}>S{index + 1}</Text>
          <Text style={styles.value} numberOfLines={1}>
            {reps} × {formatDecimal(weight)}
          </Text>
        </View>
      ))}
    </View>
  );
}
