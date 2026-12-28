import { ReactNode } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Card from "../Card";
import ExerciseImage from "../ExerciseImage";
import Icon from "../Icon";
import { styles } from "./ExerciseRow.styles";

export type ExerciseRowState =
  // Pendant la séance
  | { type: "todo"; onOpenMenu: () => void }
  | { type: "started"; doneSets: number; totalSets: number }
  | { type: "completed" }
  // Avant de commencer
  | { type: "editable"; onDelete: () => void; hasEditIcon?: boolean }
  // Dans une liste de choix
  | { type: "available"; icon: "plus" | "chevronDroite" }
  | { type: "chosen"; onDelete: () => void }
  | { type: "unavailable" };

interface ExerciseRowProps {
  exerciseID: string;
  name: string;
  /** Objectif ou groupe musculaire. Voir `formatExerciseGoal`. */
  detail: string;
  state: ExerciseRowState;
  /** Sans action, la ligne est verrouillée. */
  onPress?: () => void;
}

export default function ExerciseRow({ exerciseID, name, detail, state, onPress }: ExerciseRowProps) {
  return (
    <Card
      isCurrent={state.type === "started"}
      style={[
        styles.card,
        state.type === "completed" && styles.completed,
        state.type === "chosen" && styles.chosen,
        state.type === "unavailable" && styles.unavailable,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.main, hasAction(state) && styles.mainWithAction]}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={[name, detail, getStateLabel(state)].filter(Boolean).join(". ")}
        accessibilityState={{ disabled: !onPress, selected: state.type === "chosen" }}
      >
        <ExerciseImage exerciseID={exerciseID} style={styles.image} contentFit="contain" />
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
          <View style={styles.detailLine}>
            {state.type === "chosen" && <Icon name="valider" size={11} color={COLORS.accent} />}
            <Text style={styles.detail} numberOfLines={2}>
              {detail}
            </Text>
          </View>
        </View>
        {renderIndicator(state)}
      </TouchableOpacity>
      {state.type === "todo" && (
        <SideButton label={`Options : ${name}`} onPress={state.onOpenMenu}>
          <Icon name="options" size={15} color={COLORS.textMuted} />
        </SideButton>
      )}
      {(state.type === "editable" || state.type === "chosen") && (
        <SideButton label={`Supprimer ${name}`} onPress={state.onDelete}>
          <Icon name="supprimer" size={18} color={COLORS.textMuted} />
        </SideButton>
      )}
    </Card>
  );
}

/** Bouton lecture ou crayon : ils montrent ce que fait la carte, qui reste le seul bouton. */
function hasAction(state: ExerciseRowState): boolean {
  return (
    state.type === "todo" ||
    state.type === "started" ||
    state.type === "chosen" ||
    (state.type === "editable" && !!state.hasEditIcon)
  );
}

function getStateLabel(state: ExerciseRowState): string | undefined {
  if (state.type === "completed") return "Terminé";
  if (state.type === "todo") return "Démarrer";
  if (state.type === "chosen" || state.type === "editable") return "Modifier";
  if (state.type === "started") {
    const plural = state.doneSets > 1 ? "séries faites" : "série faite";
    return `En cours, ${state.doneSets} ${plural} sur ${state.totalSets}. Reprendre`;
  }
}

function renderIndicator(state: ExerciseRowState): ReactNode {
  switch (state.type) {
    case "todo":
      return <PlayBadge />;
    case "started":
      return (
        <View style={styles.started}>
          <PlayBadge isCurrent />
          <Text style={styles.progress}>
            {state.doneSets}/{state.totalSets}
          </Text>
        </View>
      );
    case "editable":
      return state.hasEditIcon ? <EditIcon /> : null;
    case "chosen":
      return <EditIcon />;
    case "completed":
      return (
        <View style={styles.indicator}>
          <Icon name="valider" size={14} color={COLORS.accent} />
        </View>
      );
    case "unavailable":
      return (
        <View style={styles.indicator}>
          <Icon name="valider" size={14} color={COLORS.textMuted} />
        </View>
      );
    case "available":
      return (
        <View style={styles.indicator}>
          <Icon
            name={state.icon}
            size={state.icon === "plus" ? 20 : 12}
            color={state.icon === "plus" ? COLORS.accent : COLORS.textMuted}
          />
        </View>
      );
  }
}

/** Rond vert : plein pour l'exercice en cours, atténué pour les suivants. */
function PlayBadge({ isCurrent = false }: { isCurrent?: boolean }) {
  return (
    <View style={[styles.play, isCurrent && styles.playCurrent]}>
      <Icon name="lecture" size={14} color={isCurrent ? COLORS.onAccent : COLORS.accent} />
    </View>
  );
}

function EditIcon() {
  return (
    <View style={styles.indicator}>
      <Icon name="modifier" size={18} color={COLORS.accent} />
    </View>
  );
}

interface SideButtonProps {
  label: string;
  onPress: () => void;
  children: ReactNode;
}

function SideButton({ label, onPress, children }: SideButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={styles.sideButton}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {children}
    </TouchableOpacity>
  );
}
