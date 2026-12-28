import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { applyGoal, updateWorkoutSets } from "../workouts";
import {
  AddExerciseSetPayload,
  AddRessentiPayload,
  AddWorkoutInformationPayload,
  CurrentWorkoutState,
  SessionExercise,
  SetSessionWeightStepPayload,
} from "./currentWorkout.types";

const emptyState: CurrentWorkoutState = {
  user: null,
  workout: null,
  date: null,
  note: null,
  ressenti: null,
  performances: [],
};

const initialState: { value: CurrentWorkoutState } = {
  value: emptyState,
};

export const currentWorkoutSlice = createSlice({
  name: "currentWorkout",
  initialState,
  reducers: {
    addWorkoutInformation: (
      state,
      action: PayloadAction<AddWorkoutInformationPayload>,
    ) => {
      state.value.user = action.payload.userToken;
      state.value.workout = action.payload.workoutID;
      state.value.date = new Date().toISOString();
      delete state.value.exercises;
      delete state.value.updatedGoals;
      delete state.value.weightSteps;
    },

    setSessionExercises: (state, action: PayloadAction<SessionExercise[]>) => {
      state.value.exercises = action.payload;
    },

    setSessionWeightStep: ({ value }, { payload }: PayloadAction<SetSessionWeightStepPayload>) => {
      value.weightSteps = { ...value.weightSteps, [payload.exerciseID]: payload.step };
    },

    addExerciseSet: (state, action: PayloadAction<AddExerciseSetPayload>) => {
      const exerciseAlreadyAdded = state.value.performances.some(
        (performance) => performance.exercise === action.payload.exerciseID,
      );

      if (exerciseAlreadyAdded) {
        for (const performance of state.value.performances) {
          if (performance.exercise === action.payload.exerciseID) {
            performance.sets.push({
              weight: action.payload.weight,
              reps: action.payload.reps,
              rest: action.payload.rest,
            });
          }
        }
      } else {
        state.value.performances.push({
          exercise: action.payload.exerciseID,
          sets: [
            {
              weight: action.payload.weight,
              reps: action.payload.reps,
              rest: action.payload.rest,
            },
          ],
        });
      }
    },

    addRessenti: (state, action: PayloadAction<AddRessentiPayload>) => {
      state.value.note = action.payload.note;
      state.value.ressenti = action.payload.ressenti;
    },

    resetCurrentWorkout: (state) => {
      state.value = { ...emptyState, performances: [] };
    },
  },
  // La séance modifiée a sa propre copie des exercices : elle suit l'objectif du programme.
  extraReducers: (builder) => {
    builder.addCase(updateWorkoutSets, ({ value }, { payload }) => {
      if (value.workout !== payload.workoutID) return;
      const exercise = value.exercises?.find((e) => e.exercise._id === payload.exerciseID);
      if (exercise) applyGoal(exercise, payload);
      // Un pas réglé dans l'objectif remplace celui choisi au minuteur.
      if (payload.weightStep) delete value.weightSteps?.[payload.exerciseID];
      value.updatedGoals = [...(value.updatedGoals ?? []), payload.exerciseID];
    });
  },
});

export const {
  addWorkoutInformation,
  setSessionExercises,
  setSessionWeightStep,
  addExerciseSet,
  addRessenti,
  resetCurrentWorkout,
} = currentWorkoutSlice.actions;

export default currentWorkoutSlice.reducer;
