import { WorkoutExerciseCreation } from "../../reducers/workoutCreation/workoutCreation.types";
import { WorkoutExercise } from "../../shared/types";
import { authHeaders } from "../../utils/authHeaders";
import { fetchJson } from "../../utils/fetchJson";

const SAVE_TIMEOUT_MS = 30_000;

interface UpdatedWorkoutResponse {
  result: boolean;
  updatedWorkout?: {
    exercises: WorkoutExercise[];
  };
}

/** Retourne les exercices à jour du programme. Échoue sans réseau ou si le serveur refuse. */
async function saveProgram(
  method: "POST" | "PUT",
  route: string,
  body: object,
  token: string,
): Promise<WorkoutExercise[]> {
  const data = await fetchJson<UpdatedWorkoutResponse>(
    `${process.env.EXPO_PUBLIC_SERVER_IP}/usersWorkouts/${route}`,
    SAVE_TIMEOUT_MS,
    { method, headers: authHeaders(token), body: JSON.stringify(body) },
  );
  if (!data.result || !data.updatedWorkout) {
    throw new Error("Programme non modifié");
  }
  return data.updatedWorkout.exercises;
}

export function addExerciseToProgram(
  workoutID: string,
  exerciseToAdd: WorkoutExerciseCreation,
  token: string,
) {
  return saveProgram("POST", "addExercise", { workoutID, exerciseToAdd }, token);
}

/** Met `exerciseToAdd` à la place de `exerciseID`, à la même position. */
export function replaceExerciseInProgram(
  workoutID: string,
  exerciseID: string,
  exerciseToAdd: WorkoutExerciseCreation,
  token: string,
) {
  return saveProgram(
    "PUT",
    "replaceExercise",
    { workoutID, exerciseID, exerciseToAdd },
    token,
  );
}
