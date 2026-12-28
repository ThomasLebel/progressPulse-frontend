import { useState } from "react";
import { AccessibilityActionEvent, View } from "react-native";
import Icon from "../../../../../components/Icon";
import { StepSign } from "../../../../../components/Stepper";
import { COLORS } from "../../../../../constants/theme";
import { formatDecimal } from "../../../../../utils/format";
import { StepWheelController } from "../../hooks/useStepWheel";
import { STEPS } from "../../stepWheel.service";
import { getDotPosition, styles } from "./StepButton.styles";

interface StepButtonProps {
  sign: StepSign;
  /** « la charge » ou « la résistance ». */
  name: string;
  /** « kg » précédé d'une espace, ou rien. */
  unit: string;
  step: number;
  wheel: StepWheelController;
  isDisabled?: boolean;
}

/** Bouton − ou + : appui court pour appliquer le pas, appui long pour le choisir. */
export default function StepButton({
  sign,
  name,
  unit,
  step,
  wheel,
  isDisabled = false,
}: StepButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  // Les lecteurs d'écran ne peuvent pas glisser : chaque pas devient une action.
  function handleAccessibilityAction(event: AccessibilityActionEvent) {
    if (isDisabled) return;
    const { actionName } = event.nativeEvent;
    if (actionName === "activate") wheel.tap(sign);
    else wheel.selectStep(Number(actionName));
  }

  return (
    <View
      ref={wheel.buttonRefs[sign]}
      collapsable={false}
      style={[styles.button, isPressed && styles.pressed, isDisabled && styles.disabled]}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`${sign > 0 ? "Augmenter" : "Diminuer"} ${name} de ${formatDecimal(step)}${unit}`}
      accessibilityHint="Maintenir pour changer le pas"
      accessibilityState={{ disabled: isDisabled }}
      accessibilityActions={[
        { name: "activate" },
        ...STEPS.map((s) => ({ name: String(s), label: `Pas de ${formatDecimal(s)}${unit}` })),
      ]}
      onAccessibilityAction={handleAccessibilityAction}
      onStartShouldSetResponder={() => !isDisabled}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(event) => {
        setIsPressed(true);
        wheel.pressButton(event, sign);
      }}
      onResponderMove={wheel.moveFinger}
      onResponderRelease={(event) => {
        setIsPressed(false);
        wheel.releaseButton(event, sign);
      }}
      onResponderTerminate={() => {
        setIsPressed(false);
        wheel.close();
      }}
    >
      {STEPS.map((s, index) => (
        <View key={s} style={[styles.dot, getDotPosition(index), s === step && styles.dotActive]} />
      ))}
      <Icon
        name={sign > 0 ? "plus" : "moins"}
        size={22}
        color={sign > 0 ? COLORS.accent : COLORS.text}
      />
    </View>
  );
}
