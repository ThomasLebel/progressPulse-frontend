import { Text, TouchableOpacity, View } from "react-native";
import Button from "../../../../../components/Button";
import Card from "../../../../../components/Card";
import { styles } from "./TopCard.styles";

interface TopCardProps {
  title: string;
  /** Les trois plus faits, du plus fait au moins fait. */
  items: { name: string; count: number }[];
  onPress: (name: string) => void;
  onSeeAll: () => void;
  /** « Tout voir » ne dit pas quoi aux lecteurs d'écran. */
  seeAllLabel: string;
}

export default function TopCard({ title, items, onPress, onSeeAll, seeAllLabel }: TopCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.items}>
        {items.length === 0 && (
          <Text style={styles.empty}>Pas encore de données pour cette période.</Text>
        )}
        {items.map(({ name, count }, index) => (
          <TouchableOpacity
            key={name}
            activeOpacity={0.7}
            style={styles.item}
            onPress={() => onPress(name)}
            accessibilityRole="button"
            accessibilityLabel={`${name}, ${count} fois`}
          >
            <Text style={styles.name} numberOfLines={2}>
              {name}
            </Text>
            <Text style={[styles.count, index === 0 && styles.countFirst]}>{count} fois</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Button
        variant="link"
        label="Tout voir"
        accessibilityLabel={seeAllLabel}
        style={styles.seeAll}
        onPress={onSeeAll}
      />
    </Card>
  );
}
