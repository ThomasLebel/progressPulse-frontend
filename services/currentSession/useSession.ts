import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSessionExercises } from "../../reducers/currentWorkout";
import { RootState } from "../../reducers/store.types";
import { WorkoutExercise } from "../../shared/types";
import {
  addToSession,
  getSessionExercises,
  replaceInSession,
} from "./currentSession.service";

/** Exercices d'une séance, avec les changements faits pendant son exécution. */
export function useSession(workoutID: string | null | undefined) {
  const dispatch = useDispatch();
  const currentWorkout = useSelector(
    (state: RootState) => state.currentWorkout.value,
  );
  const workout = useSelector((state: RootState) =>
    state.workouts.value.find((w) => w._id === workoutID),
  );
  const exercises = useMemo(
    () => getSessionExercises(workout, currentWorkout),
    [workout, currentWorkout],
  );

  return {
    workout,
    exercises,
    isInProgress: !!workoutID && currentWorkout.workout === workoutID,

    add(exercise: WorkoutExercise, isInProgram: boolean) {
      dispatch(
        setSessionExercises(addToSession(exercises, exercise, isInProgram)),
      );
    },

    replace(
      replacedID: string,
      replacement: WorkoutExercise,
      isInProgram: boolean,
    ) {
      dispatch(
        setSessionExercises(
          replaceInSession(exercises, replacedID, replacement, isInProgram),
        ),
      );
    },
  };
}
