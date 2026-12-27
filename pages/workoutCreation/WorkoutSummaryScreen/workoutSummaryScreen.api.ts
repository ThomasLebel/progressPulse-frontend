import { Workout } from "../../../shared/types";
import { fetchJson } from "../../../utils/fetchJson";
import { WorkoutPayload } from "./workoutSummaryScreen.service";

const SAVE_TIMEOUT_MS = 30_000;

export interface SaveWorkoutResponse {
  result: boolean;
  userWorkout?: Workout;
  error?: string;
}

/** Échoue sans réseau : à appeler dans un `try`. */
export async function saveWorkout(
  payload: WorkoutPayload,
): Promise<SaveWorkoutResponse> {
  return fetchJson<SaveWorkoutResponse>(
    `${process.env.EXPO_PUBLIC_SERVER_IP}/usersWorkouts/addWorkout`,
    SAVE_TIMEOUT_MS,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );
}
