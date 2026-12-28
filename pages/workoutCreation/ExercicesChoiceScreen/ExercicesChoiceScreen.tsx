import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../../components/Button";
import EmptyState from "../../../components/EmptyState";
import { useExerciseForm } from "../../../components/ExerciseFormModal";
import ExerciseGoalSheet, { getDefaultGoalValues } from "../../../components/ExerciseGoalSheet";
import ExerciseRow from "../../../components/ExerciseRow";
import Loader from "../../../components/Loader";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { addExercise } from "../../../reducers/workoutCreation";
import { Exercise } from "../../../shared/types";
import CreationLayout from "../CreationLayout";
import { useCreatedExerciseEdition } from "../hooks/useCreatedExerciseEdition";
import { formatAddedExercise } from "./exercicesChoice.service";
import { styles } from "./ExercicesChoiceScreen.styles";
import { useMuscleExercises } from "./hooks/useMuscleExercises";

type Props = NativeStackScreenProps<RootStackParamList, "exercicesChoices">;

export default function ExercicesChoicesScreen({ navigation, route }: Props) {
  const { name } = route.params;
  const dispatch = useDispatch();

  const catalog = useMuscleExercises(name);
  const form = useExerciseForm();
  const edition = useCreatedExerciseEdition();
  const createdExercises = useSelector(
    (state: RootState) => state.workoutCreation.value.exercises,
  );

  const openSheet = (exercise: Exercise) => {
    form.open(exercise, getDefaultGoalValues(exercise.muscleGroupe === "Cardio"));
  };

  const submitExercise = () => {
    const exercise = form.submit();
    if (!exercise) return;
    dispatch(addExercise(exercise));
    form.close();
  };

  const renderRow = (exercise: Exercise) => {
    const row = { exerciseID: exercise._id, name: exercise.name };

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
        subtitle="Touche un exercice pour l’ajouter ou le modifier."
        onBack={() => navigation.navigate("muscleGroup", undefined, { pop: true })}
        action={{
          label: "Voir le récap",
          icon: "chevronDroite",
          onPress: () => navigation.navigate("workoutSummary", { backTo: "muscleGroup" }),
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
        form={form}
        submitLabel="Ajouter à la séance"
        submitIcon="plus"
        onClose={form.close}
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
