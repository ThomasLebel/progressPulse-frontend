import { Text, View } from "react-native";
import DividedCard from "../DividedCard";
import { styles } from "./Rows.styles";

interface Row {
  label: string;
  value: string;
  /** Met en valeur le libellé plutôt que la valeur : « 77,4 kg » puis sa date. */
  isLabelStrong?: boolean;
}

/** Lignes « libellé, valeur » dans une carte. */
export default function Rows({ rows }: { rows: Row[] }) {
  return (
    <DividedCard>
      {rows.map(({ label, value, isLabelStrong }, index) => (
        <View key={index} style={styles.row} accessible>
          <Text style={isLabelStrong ? styles.strong : styles.muted}>{label}</Text>
          <Text style={isLabelStrong ? styles.muted : styles.strong}>{value}</Text>
        </View>
      ))}
    </DividedCard>
  );
}
