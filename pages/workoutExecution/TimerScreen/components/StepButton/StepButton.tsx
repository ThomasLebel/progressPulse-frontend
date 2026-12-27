import Feather from "@expo/vector-icons/Feather";
import { useRef, useState } from "react";
import { AccessibilityActionEvent, HostInstance, View } from "react-native";

import { COLORS } from "../../../../../constants/theme";
import { StepSign, StepWheelController } from "../../hooks/useStepWheel";
import { formatWeight, STEPS } from "../../stepWheel.service";
import { getDotPosition, styles } from "./StepButton.styles";

interface StepButtonProps {
  sign: StepSign;
  step: number;
  wheel: StepWheelController;
  onTap: (sign: StepSign) => void;
  onSelect: (sign: StepSign, step: number) => void;
}

/** Bouton − ou + : appui court pour appliquer le pas, appui long pour le choisir. */
export default function StepButton({
  sign,
  step,
  wheel,
  onTap,
  onSelect,
}: StepButtonProps) {
  const buttonRef = useRef<HostInstance>(null);
  const [isPressed, setIsPressed] = useState(false);
  const verb = sign > 0 ? "Ajouter" : "Enlever";

  // Les lecteurs d'écran ne peuvent pas glisser : chaque pas devient une action.
  function handleAccessibilityAction(event: AccessibilityActionEvent) {
    const { actionName } = event.nativeEvent;
    if (actionName === "activate") onTap(sign);
    else onSelect(sign, Number(actionName));
  }

  return (
    <View
      ref={buttonRef}
      collapsable={false}
      style={[styles.button, isPressed && styles.buttonPressed]}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`${verb} ${formatWeight(step)}`}
      accessibilityHint="Appui long pour changer le pas"
      accessibilityActions={[
        { name: "activate" },
        ...STEPS.map((s) => ({
          name: String(s),
          label: `${verb} ${formatWeight(s)}`,
        })),
      ]}
      onAccessibilityAction={handleAccessibilityAction}
      onStartShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(event) => {
        setIsPressed(true);
        wheel.pressButton(event, sign, buttonRef.current);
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
        <View
          key={s}
          style={[
            styles.dot,
            getDotPosition(index),
            s === step && styles.dotActive,
          ]}
        />
      ))}
      <Feather
        name={sign > 0 ? "plus" : "minus"}
        size={22}
        color={COLORS.textPrimary}
      />
    </View>
  );
}
