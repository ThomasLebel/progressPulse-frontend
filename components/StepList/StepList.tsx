import { Text, View } from "react-native";
import { styles } from "./StepList.styles";

/** Étapes numérotées d'un exercice. */
export default function StepList({ steps }: { steps: string[] }) {
  return (
    <View style={styles.list}>
      {steps.map((step, index) => (
        <View key={index} style={styles.step} accessible>
          <View style={styles.badge}>
            <Text style={styles.number}>{index + 1}</Text>
          </View>
          <Text style={styles.text}>{step}</Text>
        </View>
      ))}
    </View>
  );
}
