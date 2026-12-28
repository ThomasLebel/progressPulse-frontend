import { ScrollView, Text, TouchableOpacity } from "react-native";
import { styles } from "./FilterChips.styles";

interface FilterChipsProps<Value extends string> {
  options: readonly { value: Value; label: string }[];
  selected: Value;
  onSelect: (value: Value) => void;
}

/** Un seul filtre actif. La rangée défile jusqu'aux bords d'un écran à marges de 22 px. */
export default function FilterChips<Value extends string>({
  options,
  selected,
  onSelect,
}: FilterChipsProps<Value>) {
  return (
    <ScrollView
      horizontal
      style={styles.list}
      contentContainerStyle={styles.content}
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {options.map(({ value, label }) => {
        const isSelected = value === selected;
        return (
          <TouchableOpacity
            key={value}
            activeOpacity={0.7}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => onSelect(value)}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected: isSelected }}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
