import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { SectionList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import { toWorkoutExercise, useExerciseForm } from "../../../components/ExerciseFormModal";
import ExerciseGoalSheet, { getDefaultGoalValues } from "../../../components/ExerciseGoalSheet";
import ExerciseRow from "../../../components/ExerciseRow";
import FilterChips from "../../../components/FilterChips";
import SearchField from "../../../components/SearchField";
import { SPACING } from "../../../constants/theme";
import { RootStackParamList } from "../../../models/navigation";
import { useSession, useSessionExercise } from "../../../services/currentSession";
import { replaceExerciseInProgram, useProgramSave } from "../../../services/workoutProgram";
import { Exercise } from "../../../shared/types";
import muscleGroupIcons from "../../../utils/muscleGroupIcons";
import ReplacementEmpty from "./components/ReplacementEmpty";
import { useLastPerformance } from "./hooks/useLastPerformance";
import { useReplacedTimer } from "./hooks/useReplacedTimer";
import { useReplacementSearch } from "./hooks/useReplacementSearch";
import { styles } from "./ReplaceExerciseScreen.styles";
import { getReplaceableProgramID } from "./replaceExercise.service";

type Props = NativeStackScreenProps<RootStackParamList, "replaceExercise">;

const ALL_MUSCLES = "";
const MUSCLE_FILTERS = [
  { label: "Tous", value: ALL_MUSCLES },
  ...muscleGroupIcons.map(({ name }) => ({ label: name, value: name })),
];

export default function ReplaceExerciseScreen({ navigation, route }: Props) {
  const { workoutID, exerciseID } = route.params;

  const { top } = useSafeAreaInsets();
  const bottomSpace = useBottomBarSpace();
  const session = useSession(workoutID);
  const replaced = useSessionExercise(workoutID, exerciseID)!;
  const search = useReplacementSearch(replaced.exercise);
  const lastPerformance = useLastPerformance();
  const timer = useReplacedTimer(exerciseID);
  const form = useExerciseForm();
  const programSave = useProgramSave();
  const [isPrefilled, setIsPrefilled] = useState(false);

  const programID = getReplaceableProgramID(
    session.workout,
    replaced,
    form.exercise?._id,
  );

  const openForm = (exercise: Exercise) => {
    const values = lastPerformance.getFormValues(exercise);
    setIsPrefilled(!!values);
    form.open(exercise, values ?? getDefaultGoalValues(exercise.muscleGroupe === "Cardio"));
  };

  const closeForm = () => {
    // Pendant l'envoi, la popup reste ouverte pour garder la saisie en cas d'échec.
    if (programSave.isSaving) return;
    programSave.clearError();
    form.close();
  };

  const togglePermanent = () => {
    programSave.clearError();
    form.togglePermanent();
  };

  const submit = async () => {
    const replacement = form.submit();
    if (!replacement || !form.exercise) return;

    const isPermanent = form.isPermanent && !!programID;
    if (isPermanent) {
      const isSaved = await programSave.save(workoutID, (token) =>
        replaceExerciseInProgram(workoutID, programID, replacement, token),
      );
      if (!isSaved) return;
    }
    session.replace(
      exerciseID,
      toWorkoutExercise(form.exercise, replacement),
      isPermanent,
    );
    timer.stop();
    form.close();
    navigation.navigate("startWorkout", { workoutID }, { pop: true });
  };

  const isInSession = ({ _id }: Exercise) => session.exercises.some((e) => e.exercise._id === _id);

  return (
    <>
      <BottomBarLayout
        header={
          <View style={[styles.header, { paddingTop: top + SPACING.s8 }]}>
            <View style={styles.titles}>
              <Text style={styles.title} accessibilityRole="header">
                Remplacer
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {replaced.exercise.name}
              </Text>
            </View>
            <SearchField
              placeholder="Rechercher un exercice"
              value={search.query}
              onChangeText={search.setQuery}
            />
            <FilterChips
              options={MUSCLE_FILTERS}
              selected={search.muscleGroup ?? ALL_MUSCLES}
              onSelect={(value) => search.setMuscleGroup(value || null)}
            />
          </View>
        }
        renderBar={(blurTarget) => (
          <ActionBar blurTarget={blurTarget} onBack={() => navigation.goBack()} />
        )}
      >
        <SectionList
          sections={search.sections}
          keyExtractor={(exercise) => exercise._id}
          contentContainerStyle={[styles.listContent, { paddingBottom: bottomSpace }]}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {section.title}
            </Text>
          )}
          renderItem={({ item }) => (
            <View style={styles.row}>
              {isInSession(item) ? (
                <ExerciseRow
                  exerciseID={item._id}
                  name={item.name}
                  detail="Déjà dans la séance"
                  state={{ type: "unavailable" }}
                />
              ) : (
                <ExerciseRow
                  exerciseID={item._id}
                  name={item.name}
                  detail={item.muscleGroupe}
                  state={{ type: "available", icon: "chevronDroite" }}
                  onPress={() => openForm(item)}
                />
              )}
            </View>
          )}
          renderSectionFooter={() => <View style={styles.sectionEnd} />}
          ListEmptyComponent={
            <ReplacementEmpty
              isLoading={search.isLoading}
              isCatalogEmpty={search.isCatalogEmpty}
              onRetry={search.reload}
            />
          }
        />
      </BottomBarLayout>

      <ExerciseGoalSheet
        form={{ ...form, togglePermanent }}
        text={isPrefilled ? "Prérempli avec ta dernière performance." : undefined}
        submitLabel="Remplacer"
        isSaving={programSave.isSaving}
        saveError={
          programSave.hasFailed
            ? "Le programme n’a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer."
            : undefined
        }
        permanentLabel={programID ? "Remplacer définitivement dans le programme" : undefined}
        onClose={closeForm}
        onSubmit={submit}
      />
    </>
  );
}
