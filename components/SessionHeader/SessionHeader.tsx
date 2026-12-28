import { Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, SPACING } from "../../constants/theme";
import Button from "../Button";
import { IconName } from "../Icon";
import { styles } from "./SessionHeader.styles";

interface SessionHeaderAction {
  label: string;
  accessibilityLabel: string;
  /** Icône en rouge, pour « Arrêter ». */
  icon?: IconName;
  onPress: () => void;
}

interface SessionHeaderProps {
  title: string;
  subtitle: string;
  actions: SessionHeaderAction[];
}

/** En-tête fixe d'une séance, à passer à `header` de `BottomBarLayout`. */
export default function SessionHeader({ title, subtitle, actions }: SessionHeaderProps) {
  const { top } = useSafeAreaInsets();
  const isStacked = useWindowDimensions().width < 360 && actions.length > 1;

  return (
    <View
      style={[styles.container, isStacked && styles.stacked, { paddingTop: top + SPACING.s8 }]}
    >
      <View style={!isStacked && styles.texts}>
        <Text style={styles.title} numberOfLines={2} accessibilityRole="header">
          {title}
        </Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={styles.actions}>
        {actions.map(({ icon, ...action }) => (
          <Button
            key={action.label}
            variant="secondary"
            icon={icon}
            iconColor={COLORS.danger}
            style={icon ? styles.actionWithIcon : styles.action}
            {...action}
          />
        ))}
      </View>
    </View>
  );
}
