import { useWindowDimensions } from "react-native";
import Button, { ButtonProps } from "../Button";
import { styles } from "./SheetActions.styles";

type SubmitAction = Pick<
  Extract<ButtonProps, { variant: "primary" }>,
  "label" | "icon" | "onPress" | "isDisabled" | "isDanger"
>;

interface SheetActionsProps {
  cancelLabel?: string;
  isCancelDisabled?: boolean;
  onCancel: () => void;
  submit: SubmitAction;
}

/** Annuler à gauche, action principale à droite, deux fois plus large. */
export default function SheetActions({
  cancelLabel = "Annuler",
  isCancelDisabled,
  onCancel,
  submit,
}: SheetActionsProps) {
  const isNarrow = useWindowDimensions().width < 360;

  return (
    <>
      <Button
        variant="secondary"
        size="sheet"
        label={cancelLabel}
        isDisabled={isCancelDisabled}
        onPress={onCancel}
        style={isNarrow ? styles.cancelNarrow : styles.cancel}
      />
      <Button
        variant="primary"
        size="sheet"
        style={isNarrow ? styles.submitNarrow : styles.submit}
        {...submit}
      />
    </>
  );
}
