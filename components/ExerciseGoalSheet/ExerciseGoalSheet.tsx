import { Text, View } from "react-native";
import { CustomSet } from "../../shared/types";
import AlertMessage from "../AlertMessage";
import Checkbox from "../Checkbox";
import DividedCard from "../DividedCard";
import { ExerciseForm } from "../ExerciseFormModal";
import ExerciseImage from "../ExerciseImage";
import Sheet from "../Sheet";
import SheetActions from "../SheetActions";
import Stepper from "../Stepper";
import { styles } from "./ExerciseGoalSheet.styles";
import { getGoalChanges, readGoal, resizeSets, toVariedSets } from "./exerciseGoalSheet.service";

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
  const error = form.hasInvalidFields ? "Remplis tous les champs." : saveError;

  function change(field: keyof typeof goal, value: number) {
    getGoalChanges(field, value).forEach(([name, text]) => form.change(name, text));
  }

  const { variedSets } = form.values;

  function changeSetCount(count: number) {
    change("sets", count);
    if (variedSets) form.changeVariedSets(resizeSets(variedSets, count));
  }

  function changeSet(index: number, changes: Partial<CustomSet>) {
    form.changeVariedSets(
      variedSets?.map((set, i) => (i === index ? { ...set, ...changes } : set)),
    );
  }

  /** En revenant au même objectif partout, celui de la première série est gardé. */
  function toggleVariedSets() {
    if (variedSets) {
      change("reps", variedSets[0].reps);
      change("charge", variedSets[0].weight);
    }
    form.changeVariedSets(variedSets ? undefined : toVariedSets(goal));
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
            onChange={changeSetCount}
          />
          {!variedSets && (
            <RepsStepper value={goal.reps} onChange={(value) => change("reps", value)} />
          )}
          {!variedSets && (
            <WeightStepper value={goal.charge} onChange={(value) => change("charge", value)} />
          )}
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
        </DividedCard>
      )}
      {!form.isCardio && (
        <Checkbox
          label="Objectif différent selon la série"
          isChecked={!!variedSets}
          isDisabled={isSaving}
          onToggle={toggleVariedSets}
        />
      )}
      {!form.isCardio &&
        variedSets?.map(({ reps, weight }, index) => (
          <View key={index} style={styles.set}>
            <Text style={styles.setTitle} accessibilityRole="header">
              Série {index + 1}
            </Text>
            <DividedCard>
              <RepsStepper
                value={reps}
                onChange={(value) => changeSet(index, { reps: value })}
              />
              <WeightStepper
                value={weight}
                onChange={(value) => changeSet(index, { weight: value })}
              />
            </DividedCard>
          </View>
        ))}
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

interface GoalStepperProps {
  value: number;
  onChange: (value: number) => void;
}

function RepsStepper(props: GoalStepperProps) {
  return <Stepper label="Répétitions" kind="integer" step={1} min={1} max={100} {...props} />;
}

function WeightStepper(props: GoalStepperProps) {
  return (
    <Stepper label="Charge" hint="en kg" kind="decimal" step={2.5} min={0} max={500} {...props} />
  );
}
