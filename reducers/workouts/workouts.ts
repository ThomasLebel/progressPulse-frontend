import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Workout, WorkoutExercise } from '../../shared/types';
import {
  SetMissedCountsPayload,
  UpdateWorkoutSetsPayload,
  RemoveExercisePayload,
  UpdateWorkoutNamePayload,
  UpdateWorkoutImagePayload,
  UpdateExercisesPayload,
} from './workouts.types';

/** Applique le nouvel objectif. Comme sur le serveur, il remet les échecs à zéro. */
export function applyGoal(
  exercise: WorkoutExercise,
  { customSets, rest, weightStep }: UpdateWorkoutSetsPayload
) {
  const isSameGoal =
    exercise.customSets.length === customSets.length &&
    exercise.customSets.every(
      ({ reps, weight }, i) =>
        reps === customSets[i].reps && weight === customSets[i].weight
    );
  if (!isSameGoal) exercise.missedCount = 0;
  exercise.customSets = customSets;
  exercise.rest = rest;
  if (weightStep) exercise.weightStep = weightStep;
}

const initialState: { value: Workout[] } = {
  value: [],
};

export const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    addAllUserWorkouts: (state, action: PayloadAction<Workout[]>) => {
      state.value = [];
      for (const seance of action.payload) {
        state.value.push(seance);
      }
    },

    addWorkout: (state, action: PayloadAction<Workout>) => {
      state.value.push(action.payload);
    },

    removeWorkout: (state, action: PayloadAction<string>) => {
      state.value = state.value.filter(
        (seance) => seance._id !== action.payload
      );
    },

    removeExercise: (state, action: PayloadAction<RemoveExercisePayload>) => {
      for (const workout of state.value) {
        if (workout._id === action.payload.workoutID) {
          workout.exercises = workout.exercises.filter(
            (exercise) => exercise.exercise._id !== action.payload.exerciseID
          );
        }
      }
    },

    updateExercises: (state, action: PayloadAction<UpdateExercisesPayload>) => {
      for (const workout of state.value) {
        if (workout._id === action.payload.workoutID) {
          workout.exercises = action.payload.exercisesToUpdate;
        }
      }
    },

    updateWorkoutSets: (
      state,
      action: PayloadAction<UpdateWorkoutSetsPayload>
    ) => {
      for (const workout of state.value) {
        if (workout._id === action.payload.workoutID) {
          for (const exercise of workout.exercises) {
            if (exercise.exercise._id === action.payload.exerciseID) {
              applyGoal(exercise, action.payload);
            }
          }
        }
      }
    },

    setMissedCounts: (
      state,
      { payload }: PayloadAction<SetMissedCountsPayload>
    ) => {
      const workout = state.value.find(({ _id }) => _id === payload.workoutID);
      for (const exercise of workout?.exercises ?? []) {
        exercise.missedCount =
          payload.missedCounts[exercise.exercise._id] ?? exercise.missedCount;
      }
    },

    updateWorkoutName: (
      state,
      action: PayloadAction<UpdateWorkoutNamePayload>
    ) => {
      for (const workout of state.value) {
        if (workout._id === action.payload.workoutID) {
          workout.name = action.payload.newName;
        }
      }
    },

    updateWorkoutImage: (
      state,
      action: PayloadAction<UpdateWorkoutImagePayload>
    ) => {
      for (const workout of state.value) {
        if (workout._id === action.payload.workoutID) {
          workout.image = action.payload.newImage;
        }
      }
    },

    removeAllWorkout: (state) => {
      state.value = [];
    },
  },
});

export const {
  addAllUserWorkouts,
  addWorkout,
  removeWorkout,
  updateWorkoutSets,
  setMissedCounts,
  removeExercise,
  updateWorkoutName,
  updateWorkoutImage,
  updateExercises,
  removeAllWorkout,
} = workoutsSlice.actions;

export default workoutsSlice.reducer;
