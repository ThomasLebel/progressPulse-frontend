import { View } from "react-native";
import { useDefaultWeightStep, WEIGHT_STEP_LIMITS } from "../../services/progression";
import AlertMessage from "../AlertMessage";
import Checkbox from "../Checkbox";
import DividedCard from "../DividedCard";
import { ExerciseForm } from "../ExerciseFormModal";
import ExerciseImage from "../ExerciseImage";
import Sheet from "../Sheet";
import SheetActions from "../SheetActions";
import Stepper from "../Stepper";
import { styles } from "./ExerciseGoalSheet.styles";
import { getGoalChanges, readGoal } from "./exerciseGoalSheet.service";

interface ExerciseGoalSheetProps {
  /**
   * De `useExerciseForm`. Toujours l'ouvrir avec des valeurs, car un réglage ne peut pas être
   * vide : `getDefaultGoalValues`, `getValuesFromGoal` ou `getValuesFromSets`.
   */
  form: ExerciseForm;
  text?: string;
  submitLabel: string;
  submitIcon?: "plus" | "valider";
  isSaving?: boolean;
  saveError?: string;
  /** Texte de la case « programme ». Sans lui, la case est masquée. */
  permanentLabel?: string;
  onClose: () => void;
  onSubmit: () => void;
}

/** Objectif d'un exercice : séries, répétitions, charge et repos, ou durée et résistance. */
export default function ExerciseGoalSheet({
  form,
  text = "Fixe ton objectif pour cet exercice.",
  submitLabel,
  submitIcon = "valider",
  isSaving = false,
  saveError,
  permanentLabel,
  onClose,
  onSubmit,
}: ExerciseGoalSheetProps) {
  const goal = readGoal(form.values, form.isCardio);
  const defaultWeightStep = useDefaultWeightStep(form.exercise);
  const weightStep = Number(form.values.weightStep) || defaultWeightStep;
  const error = form.hasInvalidFields ? "Remplis tous les champs." : saveError;

  function change(field: keyof typeof goal, value: number) {
    getGoalChanges(field, value).forEach(([name, text]) => form.change(name, text));
  }

  return (
    <Sheet
      isOpen={form.isOpen}
      isDismissable={!isSaving}
      onClose={onClose}
      title={form.exercise?.name ?? ""}
      text={text}
      leading={
        form.exercise && (
          <ExerciseImage
            exerciseID={form.exercise._id}
            style={styles.image}
            contentFit="contain"
          />
        )
      }
      actions={
        <SheetActions
          onCancel={onClose}
          isCancelDisabled={isSaving}
          submit={{
            label: isSaving ? "Enregistrement…" : submitLabel,
            icon: submitIcon,
            isDisabled: isSaving,
            onPress: onSubmit,
          }}
        />
      }
    >
      {form.isCardio ? (
        <DividedCard>
          <Stepper
            label="Durée"
            hint="en minutes"
            kind="integer"
            step={1}
            min={1}
            max={300}
            value={goal.duration}
            onChange={(value) => change("duration", value)}
          />
          {/* Sert aussi à l'inclinaison et à la vitesse : décimales, sans limite haute gênante. */}
          <Stepper
            label="Résistance"
            hint="niveau"
            kind="decimal"
            step={0.5}
            min={0}
            max={999}
            value={goal.charge}
            onChange={(value) => change("charge", value)}
          />
        </DividedCard>
      ) : (
        <DividedCard>
          <Stepper
            label="Séries"
            kind="integer"
            step={1}
            min={1}
            max={20}
            value={goal.sets}
            onChange={(value) => change("sets", value)}
          />
          <Stepper
            label="Répétitions"
            kind="integer"
            step={1}
            min={1}
            max={100}
            value={goal.reps}
            onChange={(value) => change("reps", value)}
          />
          <Stepper
            label="Charge"
            hint="en kg"
            kind="decimal"
            step={2.5}
            min={0}
            max={500}
            value={goal.charge}
            onChange={(value) => change("charge", value)}
          />
          <Stepper
            label="Repos"
            hint="entre les séries"
            kind="duration"
            step={15}
            min={0}
            max={600}
            value={goal.rest}
            onChange={(value) => change("rest", value)}
          />
          {goal.charge > 0 && (
            <Stepper
              label="Pas de charge"
              hint="augmentation, en kg"
              kind="decimal"
              step={0.5}
              {...WEIGHT_STEP_LIMITS}
              value={weightStep}
              onChange={(value) => form.change("weightStep", String(value))}
            />
          )}
        </DividedCard>
      )}
      {permanentLabel && (
        <Checkbox
          label={permanentLabel}
          isChecked={form.isPermanent}
          isDisabled={isSaving}
          onToggle={form.togglePermanent}
        />
      )}
      {error && (
        <View style={styles.alert}>
          <AlertMessage message={error} />
        </View>
      )}
    </Sheet>
  );
}
