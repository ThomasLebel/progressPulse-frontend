import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, ScrollView, Text, View } from "react-native";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
import { useDispatch } from "react-redux";
import Button from "../../../components/LegacyButton";
import ExerciseBtn from "../../../components/ExerciseBtn";
import ExerciseFormModal, {
  EMPTY_FORM_VALUES,
  toWorkoutExercise,
  useExerciseForm,
} from "../../../components/ExerciseFormModal";
import Loader from "../../../components/Loader";
import Underline from "../../../components/Underline";
import { COLORS } from "../../../constants/theme";
import { Exercise } from "../../../shared/types";
import { RootStackParamList } from "../../../models/navigation";
import { addExercise } from "../../../reducers/workoutCreation";
import { useSession } from "../../../services/currentSession";
import {
  addExerciseToProgram,
  useProgramSave,
} from "../../../services/workoutProgram";
import { styles } from "./ExercicesChoiceScreen.styles";
import { useMuscleExercises } from "./hooks/useMuscleExercises";

type Props = NativeStackScreenProps<RootStackParamList, "exercicesChoices">;

export default function ExercicesChoicesScreen({ navigation, route }: Props) {
  const { name, isWorkoutAlreadyCreated, workoutID } = route.params;
  const dispatch = useDispatch();

  const catalog = useMuscleExercises(name);
  const form = useExerciseForm();
  const session = useSession(workoutID);
  const programSave = useProgramSave();

  const validateLabel = isWorkoutAlreadyCreated
    ? "Retourner à ma séance"
    : "Voir le récap";

  const saveError = session.isInProgress
    ? "Le programme n'a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer"
    : "L'exercice n'a pas pu être ajouté. Vérifie ta connexion puis réessaie";

  const closeModal = () => {
    // Pendant l'envoi, la modale reste ouverte pour garder la saisie en cas d'échec.
    if (programSave.isSaving) return;
    programSave.clearError();
    form.close();
  };

  const openModal = (exercise: Exercise) => {
    form.open(exercise, session.isInProgress ? EMPTY_FORM_VALUES : undefined);
  };

  const togglePermanent = () => {
    programSave.clearError();
    form.togglePermanent();
  };

  const submitExercise = async () => {
    const exercise = form.submit();
    if (!exercise || !form.exercise) return;

    if (!isWorkoutAlreadyCreated) {
      dispatch(addExercise(exercise));
      form.close();
      return;
    }

    // Pendant la séance, l'ajout ne vaut que pour elle, sauf si la case est cochée.
    const isPermanent = !session.isInProgress || form.isPermanent;
    if (isPermanent) {
      const isSaved = await programSave.save(workoutID as string, (token) =>
        addExerciseToProgram(workoutID as string, exercise, token),
      );
      if (!isSaved) return;
    }
    if (session.isInProgress) {
      session.add(toWorkoutExercise(form.exercise, exercise), isPermanent);
    }
    form.close();
  };

  const handleBack = () => {
    navigation.navigate(
      "muscleGroup",
      { workoutID: workoutID ?? undefined, isWorkoutAlreadyCreated },
      { pop: true },
    );
  };

  const handleValidate = () => {
    if (!isWorkoutAlreadyCreated) {
      navigation.navigate("workoutSummary", { backTo: "muscleGroup" });
    } else {
      navigation.navigate("startWorkout", { workoutID: workoutID as string }, { pop: true });
    }
  };

  return (
    <View style={styles.container}>
      <ExerciseFormModal
        form={form}
        submitLabel="Ajouter à la séance"
        isSaving={programSave.isSaving}
        saveError={programSave.hasFailed ? saveError : undefined}
        permanentLabel={
          session.isInProgress ? "Garder dans le programme" : undefined
        }
        onClose={closeModal}
        onSubmit={submitExercise}
        onTogglePermanent={togglePermanent}
      />
      <View style={styles.topContainer}>
        <View style={{ marginVertical: 20 }}>
          <Text style={styles.title}>{name}</Text>
          <Underline width={40} />
        </View>
      </View>
      <View style={styles.btnContainer}>
        <ScrollView
          contentContainerStyle={{
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
            paddingBottom: 75,
          }}
        >
          {catalog.exercises.map((exercise) => (
            <ExerciseBtn
              key={exercise._id}
              exerciseID={exercise._id}
              textButton={exercise.name}
              openModal={() => openModal(exercise)}
              accessibilityLabel={`Sélectionné l'exercice ${exercise.name}`}
              workoutID={workoutID}
              isWorkoutAlreadyCreated={isWorkoutAlreadyCreated}
            />
          ))}
          {catalog.exercises.length === 0 && (
            <View style={styles.emptyContainer}>
              {catalog.isLoading ? (
                <Loader />
              ) : (
                <>
                  <FontAwesome6
                    name="cloud-arrow-down"
                    size={48}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.emptyText}>
                    Ces exercices ne sont pas encore sur ton téléphone.
                    Connecte-toi à internet puis réessaie.
                  </Text>
                  <Button
                    textButton="Réessayer"
                    textColor={COLORS.background}
                    width={200}
                    background={COLORS.primary}
                    onPress={catalog.reload}
                    accessibilityLabel="Réessayer de récupérer les exercices"
                  />
                </>
              )}
            </View>
          )}
        </ScrollView>
      </View>
      <View style={styles.bottomContainer}>
        <Pressable
          style={styles.backBtn}
          onPress={handleBack}
          accessibilityLabel="Revenir sur la page pour choisir le groupe musculaire"
        >
          <FontAwesome6 name="chevron-left" size={14} color={COLORS.textSecondary} />
          <Text style={styles.backBtnText}>Retour</Text>
        </Pressable>
        <Pressable
          style={styles.validateBtn}
          onPress={handleValidate}
          accessibilityLabel={validateLabel}
        >
          <FontAwesome6 name="check" size={15} color={COLORS.background} />
          <Text style={styles.validateBtnText}>{validateLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
