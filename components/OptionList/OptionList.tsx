import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import DividedCard from "../DividedCard";
import Icon, { IconName } from "../Icon";
import { styles } from "./OptionList.styles";

interface SettingOption {
  icon: IconName;
  label: string;
  /** Valeur actuelle. Sans elle, la ligne est une simple action, sans chevron. */
  value?: string;
  onPress: () => void;
}

/** Lignes de réglages : chacune ouvre une popup ou un écran. */
export function SettingList({ options }: { options: SettingOption[] }) {
  return (
    <DividedCard>
      {options.map(({ icon, label, value, onPress }) => (
        <TouchableOpacity
          key={label}
          activeOpacity={0.7}
          style={styles.row}
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={value ? `${label} : ${value}` : label}
        >
          <View style={styles.icon}>
            <Icon name={icon} size={17} color={COLORS.textMuted} />
          </View>
          <View style={styles.texts}>
            {value !== undefined && <Text style={styles.caption}>{label}</Text>}
            <Text style={styles.text} numberOfLines={1}>
              {value ?? label}
            </Text>
          </View>
          {value !== undefined && (
            <Icon name="chevronDroite" size={11} color={COLORS.textMuted} />
          )}
        </TouchableOpacity>
      ))}
    </DividedCard>
  );
}

interface ChoiceListProps<Value extends string> {
  options: readonly { value: Value; label: string }[];
  selected?: Value | null;
  /** Le choix s'applique tout de suite, sans bouton Enregistrer. */
  onSelect: (value: Value) => void;
  accessibilityLabel: string;
}

/** Liste à choix unique, avec une coche sur la ligne choisie. */
export function ChoiceList<Value extends string>({
  options,
  selected,
  onSelect,
  accessibilityLabel,
}: ChoiceListProps<Value>) {
  return (
    <DividedCard accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel}>
      {options.map(({ value, label }) => (
        <TouchableOpacity
          key={value}
          activeOpacity={0.7}
          style={styles.row}
          onPress={() => onSelect(value)}
          accessibilityRole="radio"
          accessibilityLabel={label}
          accessibilityState={{ checked: value === selected }}
        >
          <Text style={[styles.text, styles.texts]}>{label}</Text>
          {value === selected && <Icon name="valider" size={14} color={COLORS.accent} />}
        </TouchableOpacity>
      ))}
    </DividedCard>
  );
}
