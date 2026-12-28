import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "../../../../../components/Icon";
import Rows from "../../../../../components/Rows";
import { ExercisePerformance, formatSet, formatShortDate } from "../../exercice.service";
import { styles } from "./LastPerformances.styles";

interface LastPerformancesProps {
  /** De la plus récente à la plus ancienne. Au moins une. */
  performances: ExercisePerformance[];
  isCardio: boolean;
}

/** Dernières séances de l'exercice, une à la fois. */
export default function LastPerformances({ performances, isCardio }: LastPerformancesProps) {
  const [index, setIndex] = useState(0);
  const { date, sets } = performances[index];

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2} accessibilityRole="header">
          Dernières performances
        </Text>
        <View style={styles.pager}>
          <PagerButton
            icon="precedent"
            label="Séance précédente"
            isDisabled={index === performances.length - 1}
            onPress={() => setIndex(index + 1)}
          />
          <Text style={styles.date} accessibilityLiveRegion="polite">
            {formatShortDate(date)}
          </Text>
          <PagerButton
            icon="suivant"
            label="Séance suivante"
            isDisabled={index === 0}
            onPress={() => setIndex(index - 1)}
          />
        </View>
      </View>
      <Rows
        rows={sets.map((set, i) => ({ label: `Série ${i + 1}`, value: formatSet(set, isCardio) }))}
      />
    </View>
  );
}

interface PagerButtonProps {
  icon: "precedent" | "suivant";
  label: string;
  isDisabled: boolean;
  onPress: () => void;
}

function PagerButton({ icon, label, isDisabled, onPress }: PagerButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.button, isDisabled && styles.buttonDisabled]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled }}
    >
      <Icon name={icon} size={16} />
    </TouchableOpacity>
  );
}
