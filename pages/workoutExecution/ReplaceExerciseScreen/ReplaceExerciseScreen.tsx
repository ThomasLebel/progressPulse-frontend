import { FontAwesome6 } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  SectionList,
  Text,
  TextInput,
  View,
} from "react-native";
import Button from "../../../components/LegacyButton";
import ExerciseFormModal, {
  EMPTY_FORM_VALUES,
  toWorkoutExercise,
  useExerciseForm,
} from "../../../components/ExerciseFormModal";
import Loader from "../../../components/Loader";
import Underline from "../../../components/Underline";
import { COLORS } from "../../../constants/theme";
import { RootStackParamList } from "../../../models/navigation";
import { useSession, useSessionExercise } from "../../../services/currentSession";
import {
  replaceExerciseInProgram,
  useProgramSave,
} from "../../../services/workoutProgram";
import { Exercise } from "../../../shared/types";
import muscleGroupIcons from "../../../utils/muscleGroupIcons";
import ReplacementRow from "./components/ReplacementRow";
import { useLastPerformance } from "./hooks/useLastPerformance";
import { useReplacedTimer } from "./hooks/useReplacedTimer";
import { useReplacementSearch } from "./hooks/useReplacementSearch";
import { styles } from "./ReplaceExerciseScreen.styles";
import { getReplaceableProgramID } from "./replaceExercise.service";

type Props = NativeStackScreenProps<RootStackParamList, "replaceExercise">;

const MUSCLE_FILTERS = [
  { label: "Tous", value: null },
  ...muscleGroupIcons.map(({ name }) => ({ label: name, value: name })),
];

export default function ReplaceExerciseScreen({ navigation, route }: Props) {
  const { workoutID, exerciseID } = route.params;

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
    form.open(exercise, values ?? EMPTY_FORM_VALUES);
  };

  const closeForm = () => {
    // Pendant l'envoi, la modale reste ouverte pour garder la saisie en cas d'échec.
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

  return (
    <View style={styles.container}>
      <ExerciseFormModal
        form={form}
        info={
          isPrefilled
            ? "Prérempli avec ta dernière performance. Tu peux tout modifier."
            : undefined
        }
        submitLabel="Remplacer"
        isSaving={programSave.isSaving}
        saveError={
          programSave.hasFailed
            ? "Le programme n'a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer"
            : undefined
        }
        permanentLabel={
          programID ? "Remplacer définitivement dans le programme" : undefined
        }
        onClose={closeForm}
        onSubmit={submit}
        onTogglePermanent={togglePermanent}
      />

      <View style={styles.header}>
        <Pressable
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Retour à la séance"
        >
          <FontAwesome6 name="chevron-left" size={18} color={COLORS.primary} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={styles.title}>Remplacer</Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {replaced.exercise.name}
          </Text>
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Rechercher un exercice"
        placeholderTextColor={COLORS.textSecondary}
        value={search.query}
        onChangeText={search.setQuery}
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Rechercher un exercice"
      />

      <ScrollView
        horizontal
        style={styles.filters}
        contentContainerStyle={styles.filtersContent}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {MUSCLE_FILTERS.map(({ label, value }) => {
          const isSelected = search.muscleGroup === value;
          return (
            <Pressable
              key={label}
              style={[styles.filter, isSelected && styles.filterSelected]}
              onPress={() => search.setMuscleGroup(value)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Text
                style={[
                  styles.filterText,
                  isSelected && styles.filterTextSelected,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <SectionList
        sections={search.sections}
        keyExtractor={(exercise) => exercise._id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Underline width={40} />
          </View>
        )}
        renderItem={({ item }) => (
          <ReplacementRow
            exercise={item}
            isInSession={session.exercises.some(
              (e) => e.exercise._id === item._id,
            )}
            onPress={() => openForm(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            {search.isLoading ? (
              <Loader />
            ) : search.isCatalogEmpty ? (
              <>
                <Text style={styles.emptyText}>
                  Les exercices ne sont pas encore sur ton téléphone.
                  Connecte-toi à internet puis réessaie.
                </Text>
                <Button
                  textButton="Réessayer"
                  textColor={COLORS.background}
                  width={200}
                  background={COLORS.primary}
                  onPress={search.reload}
                  accessibilityLabel="Réessayer de récupérer les exercices"
                />
              </>
            ) : (
              <Text style={styles.emptyText}>Aucun exercice trouvé</Text>
            )}
          </View>
        }
      />
    </View>
  );
}
