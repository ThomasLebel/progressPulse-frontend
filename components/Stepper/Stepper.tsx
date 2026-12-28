import { ReactNode } from "react";
import { Text, TextInput, View } from "react-native";
import { COLORS } from "../../constants/theme";
import IconButton from "../IconButton";
import { styles } from "./Stepper.styles";
import { StepperRules } from "./stepper.service";
import { StepSign, useStepper } from "./useStepper";

interface StepperProps extends StepperRules {
  label: string;
  /** « en kg » : sous le libellé en petite taille, sous le réglage en grande. */
  hint?: string;
  /** Si le titre de la popup nomme déjà la valeur. Grande taille seulement. */
  isLabelHidden?: boolean;
  value: number;
  /** Appelé aussi pendant la frappe : toucher un bouton sans fermer le clavier ne perd rien. */
  onChange: (value: number) => void;
  /** small : une ligne de popup, à poser dans `DividedCard`. large : au minuteur. */
  size?: "small" | "large";
  /** Valeur verrouillée : ni boutons, ni saisie. */
  isDisabled?: boolean;
  /** Remplace les boutons − et +, pour la molette du pas de la charge. */
  renderButton?: (sign: StepSign) => ReactNode;
}

/** Réglage d'une valeur : − et +, appui long pour faire défiler, ou saisie au clavier. */
export default function Stepper({
  label,
  hint,
  isLabelHidden,
  value,
  onChange,
  size = "small",
  isDisabled,
  renderButton,
  ...rules
}: StepperProps) {
  const isLarge = size === "large";
  const stepper = useStepper({ value, onChange, rules });

  function renderSide(sign: StepSign) {
    if (renderButton) return renderButton(sign);
    return (
      <IconButton
        icon={sign > 0 ? "plus" : "moins"}
        size={size}
        isDisabled={isDisabled}
        accessibilityLabel={`${sign > 0 ? "Augmenter" : "Diminuer"} : ${label}`}
        onPress={() => stepper.move(sign)}
        onLongPress={() => stepper.startRepeat(sign)}
        onPressOut={stepper.stopRepeat}
      />
    );
  }

  const control = (
    <View style={[styles.control, isLarge && styles.controlLarge]}>
      {renderSide(-1)}
      <TextInput
        style={[styles.input, isLarge && styles.inputLarge]}
        value={stepper.text}
        editable={!isDisabled}
        onFocus={stepper.startTyping}
        onChangeText={stepper.type}
        onBlur={stepper.endTyping}
        // « : » est absent du clavier numérique : « 130 » suffit pour 1:30.
        keyboardType={rules.kind === "decimal" ? "decimal-pad" : "number-pad"}
        returnKeyType="done"
        autoComplete="off"
        selectTextOnFocus
        selectionColor={COLORS.accent}
        maxFontSizeMultiplier={1.1}
        accessibilityLabel={hint ? `${label}, ${hint}` : label}
      />
      {renderSide(1)}
    </View>
  );

  if (isLarge) {
    return (
      <View style={styles.large}>
        {!isLabelHidden && (
          <Text style={[styles.labelLarge, renderButton && styles.labelAboveDots]}>{label}</Text>
        )}
        {control}
        {hint && <Text style={styles.hintLarge}>{hint}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        {hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
      {control}
    </View>
  );
}
