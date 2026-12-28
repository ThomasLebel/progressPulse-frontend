import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../../components/Button";
import EmptyState from "../../../components/EmptyState";
import { toWorkoutExercise, useExerciseForm } from "../../../components/ExerciseFormModal";
import ExerciseGoalSheet, { getDefaultGoalValues } from "../../../components/ExerciseGoalSheet";
import ExerciseRow from "../../../components/ExerciseRow";
import Loader from "../../../components/Loader";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { addExercise } from "../../../reducers/workoutCreation";
import { useSession } from "../../../services/currentSession";
import {
  addExerciseToProgram,
  useProgramSave,
} from "../../../services/workoutProgram";
import { Exercise } from "../../../shared/types";
import CreationLayout from "../CreationLayout";
import { useCreatedExerciseEdition } from "../hooks/useCreatedExerciseEdition";
import { getFinishButtonLabel } from "../workoutCreation.service";
import { formatAddedExercise } from "./exercicesChoice.service";
import { styles } from "./ExercicesChoiceScreen.styles";
import { useMuscleExercises } from "./hooks/useMuscleExercises";

type Props = NativeStackScreenProps<RootStackParamList, "exercicesChoices">;

export default function ExercicesChoicesScreen({ navigation, route }: Props) {
  const { name, isWorkoutAlreadyCreated, workoutID } = route.params;
  const dispatch = useDispatch();

  const catalog = useMuscleExercises(name);
  const form = useExerciseForm();
  const edition = useCreatedExerciseEdition();
  const session = useSession(workoutID);
  const programSave = useProgramSave();
  const createdExercises = useSelector(
    (state: RootState) => state.workoutCreation.value.exercises,
  );

  const saveError = session.isInProgress
    ? "Le programme n’a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer."
    : "L’exercice n’a pas pu être ajouté. Vérifie ta connexion puis réessaie.";

  const closeSheet = () => {
    // Pendant l'envoi, la popup reste ouverte pour garder la saisie en cas d'échec.
    if (programSave.isSaving) return;
    programSave.clearError();
    form.close();
  };

  const openSheet = (exercise: Exercise) => {
    form.open(exercise, getDefaultGoalValues(exercise.muscleGroupe === "Cardio"));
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

  const renderRow = (exercise: Exercise) => {
    const row = { exerciseID: exercise._id, name: exercise.name };

    if (isWorkoutAlreadyCreated) {
      const isInSession = session.exercises.some((e) => e.exercise._id === exercise._id);
      if (isInSession) {
        return (
          <ExerciseRow
            key={exercise._id}
            {...row}
            detail="Déjà dans la séance"
            state={{ type: "unavailable" }}
          />
        );
      }
    } else {
      const created = createdExercises.find((e) => e.exercise === exercise._id);
      if (created) {
        return (
          <ExerciseRow
            key={exercise._id}
            {...row}
            detail={formatAddedExercise(created)}
            state={{ type: "chosen", onDelete: () => edition.remove(exercise._id) }}
            onPress={() => edition.open(created)}
          />
        );
      }
    }

    return (
      <ExerciseRow
        key={exercise._id}
        {...row}
        detail={exercise.muscleGroupe}
        state={{ type: "available", icon: "plus" }}
        onPress={() => openSheet(exercise)}
      />
    );
  };

  return (
    <>
      <CreationLayout
        title={name}
        subtitle={
          isWorkoutAlreadyCreated
            ? "Touche un exercice pour l’ajouter."
            : "Touche un exercice pour l’ajouter ou le modifier."
        }
        onBack={handleBack}
        action={{
          label: getFinishButtonLabel(!!isWorkoutAlreadyCreated),
          icon: "chevronDroite",
          onPress: handleValidate,
        }}
      >
        <View style={styles.list}>{catalog.exercises.map(renderRow)}</View>
        {catalog.exercises.length === 0 &&
          (catalog.isLoading ? (
            <View style={styles.loader}>
              <Loader />
            </View>
          ) : (
            <>
              <EmptyState
                icon="haltere"
                title="Aucun exercice sur ton téléphone"
                text="Connecte-toi à internet puis réessaie."
              />
              <Button
                variant="secondary"
                label="Réessayer"
                accessibilityLabel="Réessayer de récupérer les exercices"
                style={styles.retry}
                onPress={catalog.reload}
              />
            </>
          ))}
      </CreationLayout>
      <ExerciseGoalSheet
        form={{ ...form, togglePermanent }}
        submitLabel="Ajouter à la séance"
        submitIcon="plus"
        isSaving={programSave.isSaving}
        saveError={programSave.hasFailed ? saveError : undefined}
        permanentLabel={session.isInProgress ? "Garder dans le programme" : undefined}
        onClose={closeSheet}
        onSubmit={submitExercise}
      />
      <ExerciseGoalSheet
        form={edition.form}
        text="Modifie ton objectif."
        submitLabel="Enregistrer"
        onClose={edition.form.close}
        onSubmit={edition.submit}
      />
    </>
  );
}
