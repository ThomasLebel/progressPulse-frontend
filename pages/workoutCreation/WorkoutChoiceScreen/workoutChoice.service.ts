import { WorkoutExerciseCreation } from "../../../reducers/workoutCreation/workoutCreation.types";
import { WorkoutExerciseDataAPI } from "./workoutChoice.api";

export function calculateWorkoutTime(exercises: WorkoutExerciseDataAPI[]): number {
  let times = 0;
  for (let i = 0; i < exercises.length; i++) {
    times +=
      (exercises[i].sets.length * exercises[i].rest +
        exercises[i].sets.length * 30) /
      60;
  }
  return Math.round(times);
}

export function buildExercisesToAdd(exercicesData: WorkoutExerciseDataAPI[]): WorkoutExerciseCreation[] {
  return exercicesData.map((exercise) => {
    const customSets = exercise.sets.map((set) => ({
      weight: set.weight,
      reps: set.rep,
    }));
    return {
      exercise: exercise.exercice._id,
      exerciseName: exercise.exercice.name,
      muscleGroup: exercise.exercice.muscleGroupe,
      rest: exercise.rest,
      customSets,
    };
  });
}
