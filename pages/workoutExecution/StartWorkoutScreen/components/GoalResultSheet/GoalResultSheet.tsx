import { Text, View } from "react-native";
import AlertMessage from "../../../../../components/AlertMessage";
import Button from "../../../../../components/Button";
import DividedCard from "../../../../../components/DividedCard";
import IconBadge from "../../../../../components/IconBadge";
import Rows from "../../../../../components/Rows";
import Sheet from "../../../../../components/Sheet";
import SheetActions from "../../../../../components/SheetActions";
import Stepper from "../../../../../components/Stepper";
import { GoalProposal } from "../../../../../services/progression";
import { GoalResult } from "../../hooks/useGoalProgression";
import { getSheetTexts, getSummaryRows, isCardioResult } from "./goalResultSheet.service";
import { styles } from "./GoalResultSheet.styles";

interface GoalResultSheetProps {
  isOpen: boolean;
  result: GoalResult | null;
  /** Objectif proposé, avec les réglages faits dans la popup. */
  proposal: GoalProposal | null;
  isSaving: boolean;
  hasFailed: boolean;
  onChange: (changes: Partial<GoalProposal>) => void;
  onClose: () => void;
  onAccept: () => void;
}

/** Bilan d'un exercice terminé, avec l'objectif de la prochaine fois. */
export default function GoalResultSheet({
  isOpen,
  result,
  proposal,
  isSaving,
  hasFailed,
  onChange,
  onClose,
  onAccept,
}: GoalResultSheetProps) {
  if (!result) return null;
  const { icon, title, text } = getSheetTexts(result);

  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title={title}
      text={text}
      leading={<IconBadge icon={icon} />}
      actions={
        proposal ? (
          <SheetActions
            cancelLabel="Ignorer"
            isCancelDisabled={isSaving}
            onCancel={onClose}
            submit={{
              label: isSaving ? "Enregistrement…" : "Valider",
              icon: "valider",
              isDisabled: isSaving,
              onPress: onAccept,
            }}
          />
        ) : (
          <Button
            variant="primary"
            size="sheet"
            label="Continuer"
            icon="valider"
            style={styles.confirm}
            onPress={onClose}
          />
        )
      }
    >
      <Rows rows={getSummaryRows(result)} />
      {proposal && !isCardioResult(result) && (
        <View style={styles.proposal}>
          <Text style={styles.title} accessibilityRole="header">
            Prochain objectif
          </Text>
          <DividedCard>
            <Stepper
              label="Répétitions"
              hint={`${proposal.sets} ${proposal.sets > 1 ? "séries" : "série"}`}
              kind="integer"
              step={1}
              min={1}
              max={100}
              value={proposal.reps}
              onChange={(reps) => onChange({ reps })}
            />
            <Stepper
              label="Charge"
              hint="en kg"
              kind="decimal"
              step={result.weightStep}
              min={0}
              max={500}
              value={proposal.weight}
              onChange={(weight) => onChange({ weight })}
            />
          </DividedCard>
        </View>
      )}
      {hasFailed && (
        <View style={styles.alert}>
          <AlertMessage message="L’objectif n’a pas pu être modifié. Vérifie ta connexion puis réessaie." />
        </View>
      )}
    </Sheet>
  );
}
