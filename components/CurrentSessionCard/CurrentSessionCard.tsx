import { Text, View } from "react-native";
import Button from "../Button";
import Card from "../Card";
import { styles } from "./CurrentSessionCard.styles";

interface CurrentSessionCardProps {
  name: string;
  completedExercises: number;
  totalExercises: number;
  onResume: () => void;
}

/** Séance commencée, en haut de l'accueil. */
export default function CurrentSessionCard({
  name,
  completedExercises,
  totalExercises,
  onResume,
}: CurrentSessionCardProps) {
  return (
    <Card isCurrent style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.caption}>Séance en cours</Text>
        <Text
          style={styles.count}
          accessibilityLabel={`Exercices terminés : ${completedExercises} sur ${totalExercises}`}
        >
          {completedExercises} / {totalExercises}
        </Text>
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {name}
      </Text>
      <View style={styles.bottom}>
        <View style={styles.segments}>
          {Array.from({ length: totalExercises }, (_, index) => (
            <View
              key={index}
              style={[styles.segment, index < completedExercises && styles.segmentDone]}
            />
          ))}
        </View>
        <Button
          variant="primary"
          icon="chevronDroite"
          label="Reprendre"
          accessibilityLabel={`Reprendre la séance ${name}`}
          onPress={onResume}
        />
      </View>
    </Card>
  );
}
