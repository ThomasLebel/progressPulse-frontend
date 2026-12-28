import { TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon, { WORKOUT_LOGOS } from "../Icon";
import { styles } from "./LogoPicker.styles";

const COLUMNS = 6;
const ROWS = Array.from({ length: Math.ceil(WORKOUT_LOGOS.length / COLUMNS) }, (_, row) =>
  Array.from({ length: COLUMNS }, (__, column) => WORKOUT_LOGOS[row * COLUMNS + column]),
);

interface LogoPickerProps {
  /** Nom enregistré dans `workout.image`. */
  value: string;
  onChange: (value: string) => void;
}

/** Les 22 logos de séance, tous visibles. */
export default function LogoPicker({ value, onChange }: LogoPickerProps) {
  return (
    <View style={styles.grid} accessibilityRole="radiogroup" accessibilityLabel="Logo de la séance">
      {ROWS.map((logos, row) => (
        <View key={row} style={styles.row}>
          {logos.map((logo, column) => {
            // Cases vides de la dernière ligne : elles gardent la largeur des colonnes.
            if (!logo) return <View key={column} style={styles.empty} />;
            const isSelected = logo.value === value;
            return (
              <TouchableOpacity
                key={logo.value}
                activeOpacity={0.7}
                style={[styles.logo, isSelected && styles.logoSelected]}
                onPress={() => onChange(logo.value)}
                accessibilityRole="radio"
                accessibilityLabel={logo.accessibilityLabel}
                accessibilityState={{ checked: isSelected }}
              >
                <Icon
                  name={logo.icon}
                  size={22}
                  color={isSelected ? COLORS.accent : COLORS.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}
