import { Text, View } from "react-native";
import AlertMessage from "../../../../../components/AlertMessage";
import Button from "../../../../../components/Button";
import DividedCard from "../../../../../components/DividedCard";
import IconBadge from "../../../../../components/IconBadge";
import Sheet from "../../../../../components/Sheet";
import SheetActions from "../../../../../components/SheetActions";
import { formatSet } from "../../../ExerciceScreen/exercice.service";
import { BeatenGoal } from "../../hooks/useGoalBeaten";
import { styles } from "./GoalBeatenSheet.styles";

interface GoalBeatenSheetProps {
  isOpen: boolean;
  beaten: BeatenGoal | null;
  isSaving: boolean;
  hasFailed: boolean;
  onClose: () => void;
  onUpdateGoal: () => void;
}

/** Félicitations après un exercice, avec ce qui était prévu et ce qui a été fait. */
export default function GoalBeatenSheet({
  isOpen,
  beaten,
  isSaving,
  hasFailed,
  onClose,
  onUpdateGoal,
}: GoalBeatenSheetProps) {
  if (!beaten) return null;
  const { exercise, doneSets, isInProgram } = beaten;
  const isCardio = exercise.exercise.muscleGroupe === "Cardio";

  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title="Bravo, objectif dépassé !"
      text={exercise.exercise.name}
      leading={<IconBadge icon="trophy" />}
      actions={
        isInProgram ? (
          <SheetActions
            cancelLabel="Ignorer"
            isCancelDisabled={isSaving}
            onCancel={onClose}
            submit={{
              label: isSaving ? "Enregistrement…" : "Mettre à jour",
              icon: "valider",
              isDisabled: isSaving,
              onPress: onUpdateGoal,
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
      <DividedCard>
        {exercise.customSets.map((goal, index) => (
          <View key={index} style={styles.row} accessible>
            <View style={styles.texts}>
              <Text style={styles.label}>{isCardio ? "Réalisé" : `Série ${index + 1}`}</Text>
              <Text style={styles.goal}>
                Objectif : {formatSet({ ...goal, rest: exercise.rest }, isCardio)}
              </Text>
            </View>
            <Text style={styles.done}>{formatSet(doneSets[index], isCardio)}</Text>
          </View>
        ))}
      </DividedCard>
      {isInProgram && (
        <Text style={styles.question}>
          Veux-tu faire de cette performance ton nouvel objectif ?
        </Text>
      )}
      {hasFailed && (
        <View style={styles.alert}>
          <AlertMessage message="L’objectif n’a pas pu être modifié. Vérifie ta connexion puis réessaie." />
        </View>
      )}
    </Sheet>
  );
}
