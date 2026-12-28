import { Text, TouchableOpacity, View } from "react-native";
import Card from "../../../../../components/Card";
import Icon from "../../../../../components/Icon";
import { RatingStars } from "../../../../../components/Rating";
import SetGrid from "../../../../../components/SetGrid";
import { COLORS } from "../../../../../constants/theme";
import { PerformanceSet, WorkoutHistory } from "../../../../../shared/types";
import { formatCardioSet, formatDate, splitPerformances } from "../../historyWorkoutsScreen.service";
import { styles } from "./HistoryCard.styles";

interface HistoryCardProps {
  workout: WorkoutHistory;
  isOpen: boolean;
  onToggle: () => void;
}

/** Une séance passée : la date et la note, puis le détail quand la carte est ouverte. */
export default function HistoryCard({ workout, isOpen, onToggle }: HistoryCardProps) {
  const date = formatDate(workout.date);

  return (
    <Card>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.header}
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityLabel={`Séance du ${date}, note ${workout.note ?? 0} sur 5`}
        accessibilityState={{ expanded: isOpen }}
      >
        <View style={styles.summary}>
          <Text style={styles.date}>{date}</Text>
          {workout.note > 0 && <RatingStars value={workout.note} />}
        </View>
        <Icon name={isOpen ? "moins" : "plus"} size={20} color={COLORS.accent} />
      </TouchableOpacity>
      {isOpen && <WorkoutDetails workout={workout} />}
    </Card>
  );
}

function WorkoutDetails({ workout }: { workout: WorkoutHistory }) {
  const { performances, hiddenCount } = splitPerformances(workout);

  return (
    <View style={styles.details}>
      {!!workout.ressenti && <Text style={styles.muted}>{workout.ressenti}</Text>}
      {performances.map(({ name, isCardio, sets }, index) => (
        <View key={index} style={styles.exercise}>
          <Text style={styles.exerciseName}>{isCardio ? name : `${name}, kg`}</Text>
          {isCardio ? <CardioSets sets={sets} /> : <SetGrid sets={sets} />}
        </View>
      ))}
      {hiddenCount > 0 && (
        <Text style={styles.muted}>
          Détail indisponible pour {hiddenCount} exercice{hiddenCount > 1 ? "s" : ""}.
        </Text>
      )}
    </View>
  );
}

/** Durée et résistance ne tiennent pas dans les quatre colonnes de `SetGrid`. */
function CardioSets({ sets }: { sets: PerformanceSet[] }) {
  return sets.map((set, index) => (
    <View key={index} style={styles.cardioSet} accessible>
      <Text style={styles.cardioLabel}>S{index + 1}</Text>
      <Text style={styles.cardioValue}>{formatCardioSet(set)}</Text>
    </View>
  ));
}
