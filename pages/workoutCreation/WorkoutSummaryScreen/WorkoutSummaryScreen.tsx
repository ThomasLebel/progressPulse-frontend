import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import EmptyState from "../../../components/EmptyState";
import ExerciseGoalSheet from "../../../components/ExerciseGoalSheet";
import ExerciseRow, { formatExerciseGoal } from "../../../components/ExerciseRow";
import SessionNameSheet from "../../../components/SessionNameSheet";
import { RootStackParamList } from "../../../models/navigation";
import CreationLayout from "../CreationLayout";
import { formatExerciseCount } from "../workoutCreation.service";
import { useWorkoutSummaryScreen } from "./useWorkoutSummaryScreen";
import { styles } from "./WorkoutSummaryScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "workoutSummary">;

export default function WorkoutSummaryScreen({ navigation, route }: Props) {
  const summary = useWorkoutSummaryScreen(navigation, route);

  return (
    <>
      <CreationLayout
        title="Ta séance"
        subtitle={summary.isEmpty ? formatExerciseCount(0) : "Touche un exercice pour le modifier"}
        isCentered
        onBack={summary.handleBack}
        action={
          summary.isEmpty
            ? {
                label: "Choisir des exercices",
                icon: "plus",
                onPress: summary.handleChooseExercises,
              }
            : { label: "Valider ma séance", icon: "valider", onPress: summary.openNameSheet }
        }
      >
        {summary.isEmpty && (
          <EmptyState
            icon="haltere"
            title="Aucun exercice pour l’instant"
            text="Ajoute au moins un exercice pour créer ta séance."
          />
        )}
        <View style={styles.groups}>
          {Object.entries(summary.groupedExercises).map(([group, exercises]) => (
            <View key={group} style={styles.group}>
              <Text style={styles.groupTitle} accessibilityRole="header">
                {group}
              </Text>
              {exercises.map((exercise, index) => (
                <ExerciseRow
                  key={index}
                  exerciseID={exercise.exercise}
                  name={exercise.exerciseName}
                  detail={formatExerciseGoal(exercise, group === "Cardio")}
                  state={{
                    type: "editable",
                    hasEditIcon: true,
                    onDelete: () => summary.edition.remove(exercise.exercise),
                  }}
                  onPress={() => summary.edition.open(exercise)}
                />
              ))}
            </View>
          ))}
        </View>
      </CreationLayout>

      <ExerciseGoalSheet
        form={summary.edition.form}
        text="Modifie ton objectif."
        submitLabel="Enregistrer"
        onClose={summary.edition.form.close}
        onSubmit={summary.edition.submit}
      />
      <SessionNameSheet
        isOpen={summary.isNameSheetOpen}
        title="Nomme ta séance"
        name={summary.workoutName}
        onChangeName={summary.changeWorkoutName}
        logo={summary.selectedIcon}
        onChangeLogo={summary.setSelectedIcon}
        nameError={summary.nameError}
        saveError={
          summary.hasSaveFailed
            ? "Ta séance n’a pas pu être enregistrée. Vérifie ta connexion puis réessaie."
            : undefined
        }
        isSaving={summary.isSaving}
        submitLabel="Valider ma séance"
        onClose={summary.closeNameSheet}
        onSubmit={summary.handleSubmit}
      />
    </>
  );
}
