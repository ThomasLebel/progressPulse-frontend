import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useMemo } from "react";
import { toWorkoutExercise } from "../../../components/ExerciseFormModal";
import ExerciseGoalSheet from "../../../components/ExerciseGoalSheet";
import ExercisePicker, { useExerciseSearch } from "../../../components/ExercisePicker";
import { RootStackParamList } from "../../../models/navigation";
import { useSession, useSessionExercise } from "../../../services/currentSession";
import { replaceExerciseInProgram } from "../../../services/workoutProgram";
import { useSessionExerciseForm } from "../hooks/useSessionExerciseForm";
import { useReplacedTimer } from "./hooks/useReplacedTimer";
import { buildReplacementSections, getReplaceableProgramID } from "./replaceExercise.service";

type Props = NativeStackScreenProps<RootStackParamList, "replaceExercise">;

export default function ReplaceExerciseScreen({ navigation, route }: Props) {
  const { workoutID, exerciseID } = route.params;

  const session = useSession(workoutID);
  const replaced = useSessionExercise(workoutID, exerciseID)!;
  const search = useExerciseSearch();
  const timer = useReplacedTimer(exerciseID);
  const { form, programSave, text, open, dismiss } = useSessionExerciseForm();

  const sections = useMemo(
    () => buildReplacementSections(search.catalog, search.results, replaced.exercise),
    [search.catalog, search.results, replaced.exercise],
  );
  const programID = getReplaceableProgramID(
    session.workout,
    replaced,
    form.exercise?._id,
  );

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
    <>
      <ExercisePicker
        title="Remplacer"
        subtitle={replaced.exercise.name}
        search={search}
        sections={sections}
        sessionExerciseIDs={session.exercises.map((e) => e.exercise._id)}
        rowIcon="chevronDroite"
        onSelect={open}
        onBack={() => navigation.goBack()}
      />
      <ExerciseGoalSheet
        form={form}
        text={text}
        submitLabel="Remplacer"
        isSaving={programSave.isSaving}
        saveError={
          programSave.hasFailed
            ? "Le programme n’a pas pu être modifié. Vérifie ta connexion puis réessaie, ou décoche la case pour continuer."
            : undefined
        }
        permanentLabel={programID ? "Remplacer définitivement dans le programme" : undefined}
        onClose={dismiss}
        onSubmit={submit}
      />
    </>
  );
}
