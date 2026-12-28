import { useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { ChoiceList } from "../OptionList";
import Sheet from "../Sheet";
import { styles } from "./PeriodPicker.styles";
import { PERIOD_OPTIONS, StatsPeriod } from "./periods";

interface PeriodPickerProps {
  /** Période enregistrée dans `user.statsPeriod`. */
  period: string;
  onChange: (period: StatsPeriod) => void;
}

/** « 3 mois ⌄ » en haut à droite d'un écran de statistiques, et la popup qui s'ouvre. */
export default function PeriodPicker({ period, onChange }: PeriodPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = PERIOD_OPTIONS.find(({ value }) => value === period);

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.button}
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Période : ${selected?.label ?? "à choisir"}`}
      >
        <Text style={styles.label}>{selected?.shortLabel ?? "Période"}</Text>
        <Icon name="chevronBas" size={9} color={COLORS.accent} />
      </TouchableOpacity>
      <Sheet isOpen={isOpen} onClose={() => setIsOpen(false)} title="Période">
        <ChoiceList
          accessibilityLabel="Période"
          options={PERIOD_OPTIONS}
          selected={selected?.value}
          onSelect={(value) => {
            onChange(value);
            setIsOpen(false);
          }}
        />
      </Sheet>
    </>
  );
}
