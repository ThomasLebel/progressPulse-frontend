import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { toWorkoutExercise } from "../../../components/ExerciseFormModal";
import ExerciseGoalSheet from "../../../components/ExerciseGoalSheet";
import ExercisePicker, { useExerciseSearch } from "../../../components/ExercisePicker";
import { RootStackParamList } from "../../../models/navigation";
import { useSession } from "../../../services/currentSession";
import { addExerciseToProgram } from "../../../services/workoutProgram";
import { formatExerciseCount } from "../../tabs/HomeScreen/homeScreen.service";
import { useSessionExerciseForm } from "../hooks/useSessionExerciseForm";

type Props = NativeStackScreenProps<RootStackParamList, "addExercise">;

/** Ajoute des exercices à une séance déjà créée, avant ou pendant son exécution. */
export default function AddExerciseScreen({ navigation, route }: Props) {
  const { workoutID } = route.params;
  const session = useSession(workoutID);
  const search = useExerciseSearch();
  const { form, programSave, text, open, dismiss } = useSessionExerciseForm();

  const saveError = session.isInProgress
    ? "Le programme n’a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer."
    : "L’exercice n’a pas pu être ajouté. Vérifie ta connexion puis réessaie.";

  const submit = async () => {
    const exercise = form.submit();
    if (!exercise || !form.exercise) return;

    // Pendant la séance, l'ajout ne vaut que pour elle, sauf si la case est cochée.
    const isPermanent = !session.isInProgress || form.isPermanent;
    if (isPermanent) {
      const isSaved = await programSave.save(workoutID, (token) =>
        addExerciseToProgram(workoutID, exercise, token),
      );
      if (!isSaved) return;
    }
    if (session.isInProgress) {
      session.add(toWorkoutExercise(form.exercise, exercise), isPermanent);
    }
    form.close();
  };

  const goToSession = () => navigation.navigate("startWorkout", { workoutID }, { pop: true });

  return (
    <>
      <ExercisePicker
        title="Ajouter un exercice"
        subtitle={`${formatExerciseCount(session.exercises.length)} dans ta séance`}
        search={search}
        sections={
          search.results.length > 0 ? [{ title: "Tous les exercices", data: search.results }] : []
        }
        sessionExerciseIDs={session.exercises.map((e) => e.exercise._id)}
        rowIcon="plus"
        onSelect={open}
        onBack={goToSession}
        action={{ label: "Retourner à ma séance", icon: "chevronDroite", onPress: goToSession }}
      />
      <ExerciseGoalSheet
        form={form}
        text={text}
        submitLabel="Ajouter à la séance"
        submitIcon="plus"
        isSaving={programSave.isSaving}
        saveError={programSave.hasFailed ? saveError : undefined}
        permanentLabel={session.isInProgress ? "Garder dans le programme" : undefined}
        onClose={dismiss}
        onSubmit={submit}
      />
    </>
  );
}
