import { TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./Rating.styles";

const STARS = [1, 2, 3, 4, 5];

interface RatingProps {
  /** `null` tant que rien n'est choisi. */
  value: number | null;
  onChange: (value: number) => void;
}

/** Note d'une séance, de une à cinq étoiles. */
export default function Rating({ value, onChange }: RatingProps) {
  return (
    <View
      style={styles.row}
      accessibilityRole="radiogroup"
      accessibilityLabel="Note de la séance"
    >
      {STARS.map((star) => {
        const isFilled = star <= (value ?? 0);
        return (
          <TouchableOpacity
            key={star}
            activeOpacity={0.7}
            style={styles.button}
            onPress={() => onChange(star)}
            accessibilityRole="radio"
            accessibilityLabel={`${star} sur 5`}
            accessibilityState={{ checked: star === value }}
          >
            <Icon
              name={isFilled ? "etoile" : "etoileVide"}
              size={30}
              color={isFilled ? COLORS.accent : COLORS.textMuted}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Note en lecture seule : seules les étoiles obtenues sont dessinées. */
export function RatingStars({ value }: { value: number }) {
  return (
    <View
      style={styles.stars}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${value} ${value > 1 ? "étoiles" : "étoile"} sur 5`}
    >
      {STARS.filter((star) => star <= value).map((star) => (
        <Icon key={star} name="etoile" size={14} color={COLORS.accent} />
      ))}
    </View>
  );
}
