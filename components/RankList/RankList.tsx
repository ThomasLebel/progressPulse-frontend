import { Text, TouchableOpacity, View } from "react-native";
import DividedCard from "../DividedCard";
import ProgressBar from "../ProgressBar";
import { styles } from "./RankList.styles";

interface RankItem {
  name: string;
  /** Groupe musculaire ou nombre d'exercices. */
  detail?: string;
  count: number;
}

interface RankListProps {
  /** Du plus fait au moins fait. */
  items: RankItem[];
  /** Sans action, les lignes ne sont pas cliquables. */
  onPress?: (name: string) => void;
}

/** Classement des exercices ou des séances les plus faits. */
export default function RankList({ items, onPress }: RankListProps) {
  const best = items[0]?.count ?? 0;

  return (
    <DividedCard>
      {items.map(({ name, detail, count }, index) => (
        <TouchableOpacity
          key={name}
          activeOpacity={0.7}
          style={styles.row}
          onPress={() => onPress?.(name)}
          disabled={!onPress}
          accessibilityRole={onPress ? "button" : undefined}
          accessibilityLabel={`${index + 1}. ${name}, ${count} fois`}
        >
          <Text style={[styles.rank, index === 0 && styles.rankFirst]}>{index + 1}</Text>
          <View style={styles.main}>
            <View style={styles.top}>
              <View style={styles.texts}>
                <Text style={styles.name} numberOfLines={2}>
                  {name}
                </Text>
                {!!detail && <Text style={styles.detail}>{detail}</Text>}
              </View>
              <Text style={styles.count}>×{count}</Text>
            </View>
            <ProgressBar value={best > 0 ? count / best : 0} isDim={index > 0} isThin />
          </View>
        </TouchableOpacity>
      ))}
    </DividedCard>
  );
}
