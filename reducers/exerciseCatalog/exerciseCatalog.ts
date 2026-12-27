import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Exercise } from "../../shared/types";
import {
  AddExerciseFilePayload,
  ExerciseCatalogState,
} from "./exerciseCatalog.types";

const initialState: { value: ExerciseCatalogState } = {
  value: { exercises: [], files: {}, isSetupDone: false },
};

// Volontairement conservé à la déconnexion : le catalogue est commun à tous les comptes.
export const exerciseCatalogSlice = createSlice({
  name: "exerciseCatalog",
  initialState,
  reducers: {
    setExercises: (state, action: PayloadAction<Exercise[]>) => {
      state.value.exercises = action.payload;
    },

    addExerciseFiles: (
      state,
      action: PayloadAction<AddExerciseFilePayload[]>,
    ) => {
      for (const { exerciseID, imageUrl, fileName } of action.payload) {
        state.value.files[exerciseID] = { imageUrl, fileName };
      }
    },

    removeExerciseFiles: (state, action: PayloadAction<string[]>) => {
      for (const exerciseID of action.payload) {
        delete state.value.files[exerciseID];
      }
    },

    finishSetup: (state) => {
      state.value.isSetupDone = true;
    },
  },
});

export const {
  setExercises,
  addExerciseFiles,
  removeExerciseFiles,
  finishSetup,
} = exerciseCatalogSlice.actions;

export default exerciseCatalogSlice.reducer;
