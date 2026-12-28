import { StyleSheet } from "react-native";
import Button from "../../../../../components/Button";
import Sheet from "../../../../../components/Sheet";
import StepList from "../../../../../components/StepList";

interface InstructionsSheetProps {
  isOpen: boolean;
  exerciseName: string;
  steps: string[];
  onClose: () => void;
}

export default function InstructionsSheet({
  isOpen,
  exerciseName,
  steps,
  onClose,
}: InstructionsSheetProps) {
  return (
    <Sheet
      isOpen={isOpen}
      title="Instructions"
      text={exerciseName}
      onClose={onClose}
      actions={
        <Button
          variant="primary"
          size="sheet"
          icon="valider"
          label="Compris"
          style={styles.close}
          onPress={onClose}
        />
      }
    >
      <StepList steps={steps} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  close: {
    flex: 1,
  },
});
