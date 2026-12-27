import { WorkoutExerciseCreation } from "../../../reducers/workoutCreation/workoutCreation.types";
import { WorkoutExercise } from "../../../shared/types";
import { authHeaders } from "../../../utils/authHeaders";
import { fetchJson } from "../../../utils/fetchJson";

const ADD_EXERCISE_TIMEOUT_MS = 30_000;

interface AddExerciseResponse {
  result: boolean;
  updatedWorkout?: {
    exercises: WorkoutExercise[];
  };
}

/** Retourne les exercices à jour de la séance. Échoue sans réseau ou si le serveur refuse. */
export async function addExerciseToWorkout(
  workoutID: string,
  exerciseToAdd: WorkoutExerciseCreation,
  token: string
): Promise<WorkoutExercise[]> {
  const data = await fetchJson<AddExerciseResponse>(
    `${process.env.EXPO_PUBLIC_SERVER_IP}/usersWorkouts/addExercise`,
    ADD_EXERCISE_TIMEOUT_MS,
    {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({ workoutID, exerciseToAdd }),
    }
  );
  if (!data.result || !data.updatedWorkout) {
    throw new Error("Exercice non ajouté");
  }
  return data.updatedWorkout.exercises;
}
