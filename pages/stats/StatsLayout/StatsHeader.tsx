import { Text, View } from "react-native";
import PeriodPicker, { StatsPeriod } from "../../../components/PeriodPicker";
import { styles } from "./StatsLayout.styles";

export interface StatsHeaderProps {
  title: string;
  subtitle?: string;
  /** Sans période, le choix n'est pas affiché. */
  period?: string;
  onChangePeriod?: (period: StatsPeriod) => void;
}

/** Titre d'un écran de statistiques, avec la période à droite. */
export default function StatsHeader({ title, subtitle, period, onChangePeriod }: StatsHeaderProps) {
  return (
    <View style={[styles.header, onChangePeriod && styles.headerWithPeriod]}>
      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {onChangePeriod && <PeriodPicker period={period ?? ""} onChange={onChangePeriod} />}
    </View>
  );
}
