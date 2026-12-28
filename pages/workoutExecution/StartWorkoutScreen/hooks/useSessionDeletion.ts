import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../../models/navigation";
import { RootState } from "../../../../reducers/store.types";
import { removeExercise, removeWorkout } from "../../../../reducers/workouts";
import { apiDeleteExercise, apiDeleteWorkout } from "../startWorkout.api";

type Navigation = NativeStackNavigationProp<RootStackParamList>;

/** Suppression d'un exercice du programme, ou de la séance entière. */
export function useSessionDeletion(navigation: Navigation, workoutID: string) {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.user.value.token);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string>();

  /** Lance `request` et affiche `message` si le serveur refuse ou ne répond pas. */
  async function run(request: () => Promise<boolean>, message: string) {
    setError(undefined);
    setIsDeleting(true);
    try {
      if (!(await request())) setError(message);
    } catch {
      setError(message);
    } finally {
      setIsDeleting(false);
    }
  }

  return {
    isDeleting,
    error,

    deleteExercise(exerciseID: string) {
      return run(async () => {
        const { result } = await apiDeleteExercise(workoutID, exerciseID, token as string);
        if (result) dispatch(removeExercise({ workoutID, exerciseID }));
        return result;
      }, "L’exercice n’a pas pu être supprimé. Vérifie ta connexion puis réessaie.");
    },

    deleteWorkout() {
      return run(async () => {
        const { deleted } = await apiDeleteWorkout(workoutID, token as string);
        if (!(deleted > 0)) return false;
        navigation.navigate("TabNavigator", { screen: "Home" }, { pop: true });
        dispatch(removeWorkout(workoutID));
        return true;
      }, "La séance n’a pas pu être supprimée. Vérifie ta connexion puis réessaie.");
    },
  };
}
