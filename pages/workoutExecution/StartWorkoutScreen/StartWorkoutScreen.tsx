import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, Text, View } from "react-native";
import ActionBar from "../../../components/ActionBar";
import AlertMessage from "../../../components/AlertMessage";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import ConfirmSheet from "../../../components/ConfirmSheet";
import EmptyState from "../../../components/EmptyState";
import ExerciseGoalSheet from "../../../components/ExerciseGoalSheet";
import ExerciseRow, { ExerciseRowState, formatExerciseGoal } from "../../../components/ExerciseRow";
import Loader from "../../../components/Loader";
import SessionHeader from "../../../components/SessionHeader";
import SessionNameSheet from "../../../components/SessionNameSheet";
import { RootStackParamList } from "../../../models/navigation";
import { WorkoutExercise } from "../../../shared/types";
import ExerciseMenuSheet from "./components/ExerciseMenuSheet";
import GoalResultSheet from "./components/GoalResultSheet";
import { useExerciseMenu } from "./hooks/useExerciseMenu";
import { useGoalEdition } from "./hooks/useGoalEdition";
import { useGoalProgression } from "./hooks/useGoalProgression";
import { useSessionDeletion } from "./hooks/useSessionDeletion";
import { useSessionName } from "./hooks/useSessionName";
import { styles } from "./StartWorkoutScreen.styles";
import { useStartWorkout } from "./useStartWorkout";

type Props = NativeStackScreenProps<RootStackParamList, "startWorkout">;

export default function StartWorkoutScreen({ navigation, route }: Props) {
  const { workoutID } = route.params;
  const bottomSpace = useBottomBarSpace();
  const session = useStartWorkout(navigation, workoutID);
  const sessionName = useSessionName(workoutID, session.workout);
  const goal = useGoalEdition(workoutID);
  const progression = useGoalProgression(route.params);
  const deletion = useSessionDeletion(navigation, workoutID);
  const menu = useExerciseMenu();

  // Séance supprimée, pendant le retour à l'accueil.
  if (!session.workout) return null;

  function getRowState(exercise: WorkoutExercise): ExerciseRowState {
    if (!session.isInProgress) {
      return {
        type: "editable",
        onDelete: () => deletion.deleteExercise(exercise.exercise._id),
      };
    }
    return (
      session.getProgress(exercise) ?? {
        type: "todo",
        onOpenMenu: () => menu.open(exercise.exercise),
      }
    );
  }

  function getRowAction(exercise: WorkoutExercise, state: ExerciseRowState) {
    if (state.type === "completed") return undefined;
    if (state.type === "editable") return () => goal.open(exercise);
    return () => session.openExercise(exercise.exercise._id);
  }

  function replaceExercise() {
    if (!menu.exercise) return;
    menu.close();
    session.replaceExercise(menu.exercise._id);
  }

  function getMainAction() {
    if (session.isInProgress) {
      return { label: "Terminer", icon: "valider" as const, onPress: session.goToEnding };
    }
    // Rien à faire dans une séance vide : il ne reste que « Ajouter ».
    if (session.isEmpty) return undefined;
    return { label: "Commencer", icon: "chevronDroite" as const, onPress: session.start };
  }

  async function deleteWorkout() {
    await deletion.deleteWorkout();
    session.closeConfirmation();
  }

  const headerActions = session.isInProgress
    ? [
        {
          label: "Arrêter",
          accessibilityLabel: "Arrêter la séance",
          icon: "arreter" as const,
          onPress: () => session.askConfirmation("stop"),
        },
      ]
    : [
        {
          label: "Renommer",
          accessibilityLabel: "Renommer la séance",
          onPress: sessionName.open,
        },
        {
          label: "Supprimer",
          accessibilityLabel: "Supprimer la séance",
          onPress: () => session.askConfirmation("delete"),
        },
      ];

  return (
    <>
      <BottomBarLayout
        header={
          <>
            <SessionHeader
              title={session.workout.name}
              subtitle={session.subtitle}
              actions={headerActions}
            />
            {deletion.error && !session.isInProgress && (
              <View style={styles.error}>
                <AlertMessage message={deletion.error} />
              </View>
            )}
          </>
        }
        renderBar={(blurTarget) => (
          <ActionBar
            blurTarget={blurTarget}
            onBack={session.goHome}
            onAdd={session.addExercise}
            action={getMainAction()}
          />
        )}
      >
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: bottomSpace }]}
          showsVerticalScrollIndicator={false}
        >
          {session.exercisesByGroup.map(({ group, exercises }) => (
            <View key={group} style={styles.group}>
              <Text style={styles.groupTitle} accessibilityRole="header">
                {group}
              </Text>
              {exercises.map((exercise) => {
                const state = getRowState(exercise);
                return (
                  <ExerciseRow
                    key={exercise.exercise._id}
                    exerciseID={exercise.exercise._id}
                    name={exercise.exercise.name}
                    detail={formatExerciseGoal(exercise, group === "Cardio")}
                    state={state}
                    onPress={getRowAction(exercise, state)}
                  />
                );
              })}
            </View>
          ))}
          {session.isEmpty && (
            <EmptyState
              icon="haltere"
              title="Aucun exercice pour l’instant"
              text={
                session.isInProgress
                  ? "Touche « Ajouter » pour composer ta séance."
                  : "Ajoute au moins un exercice pour commencer ta séance."
              }
            />
          )}
        </ScrollView>
      </BottomBarLayout>

      {deletion.isDeleting && session.confirmation !== "delete" && (
        <View style={styles.loading}>
          <Loader />
        </View>
      )}

      <SessionNameSheet
        isOpen={sessionName.isOpen}
        title="Modifie ta séance"
        name={sessionName.name}
        onChangeName={sessionName.changeName}
        logo={sessionName.logo}
        onChangeLogo={sessionName.setLogo}
        nameError={sessionName.nameError}
        saveError={sessionName.saveError}
        isSaving={sessionName.isSaving}
        submitLabel="Enregistrer"
        onClose={sessionName.close}
        onSubmit={sessionName.submit}
      />
      <ExerciseGoalSheet
        form={goal.form}
        text="Modifie ton objectif."
        submitLabel="Enregistrer"
        isSaving={goal.isSaving}
        saveError={
          goal.hasFailed
            ? "L’objectif n’a pas pu être modifié. Vérifie ta connexion puis réessaie."
            : undefined
        }
        onClose={goal.form.close}
        onSubmit={goal.submit}
      />
      <GoalResultSheet
        isOpen={progression.isOpen}
        result={progression.result}
        proposal={progression.proposal}
        isSaving={progression.isSaving}
        hasFailed={progression.hasFailed}
        onChange={progression.changeProposal}
        onClose={progression.close}
        onAccept={progression.accept}
      />
      <ExerciseMenuSheet
        isOpen={menu.isOpen}
        exerciseName={menu.exercise?.name ?? ""}
        onReplace={replaceExercise}
        onClose={menu.close}
      />
      <ConfirmSheet
        isOpen={session.confirmation === "stop"}
        title="Arrêter la séance ?"
        text="Ta séance n’est pas terminée. Si tu l’arrêtes, elle ne sera pas enregistrée dans ton historique."
        cancelLabel="Continuer"
        confirmLabel="Arrêter la séance"
        isDanger
        onClose={session.closeConfirmation}
        onConfirm={session.stop}
      />
      <ConfirmSheet
        isOpen={session.confirmation === "delete"}
        title="Supprimer la séance ?"
        text="Elle disparaîtra de ton accueil. Les séances déjà faites restent dans ton historique."
        confirmLabel="Supprimer"
        isDanger
        isLoading={deletion.isDeleting}
        onClose={session.closeConfirmation}
        onConfirm={deleteWorkout}
      />
      <ConfirmSheet
        isOpen={session.confirmation === "replaceSession"}
        title="Abandonner la séance en cours ?"
        text={`${
          session.otherSessionName ? `« ${session.otherSessionName} »` : "Une autre séance"
        } n’est pas terminée. Si tu commences celle-ci, elle ne sera pas enregistrée dans ton historique.`}
        confirmLabel="Commencer"
        isDanger
        onClose={session.closeConfirmation}
        onConfirm={session.replaceSession}
      />
    </>
  );
}
