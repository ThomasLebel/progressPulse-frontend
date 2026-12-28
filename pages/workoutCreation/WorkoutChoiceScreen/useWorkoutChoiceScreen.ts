import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { getWorkoutLogoIcon, IconName } from "../../../components/Icon";
import {
  addAllExercise,
  resetWorkoutCreation,
} from "../../../reducers/workoutCreation";
import { RootStackParamList } from "../../../models/navigation";
import { formatExerciseCount } from "../workoutCreation.service";
import { fetchWorkoutsByDifficulty, WorkoutAPI } from "./workoutChoice.api";
import {
  calculateWorkoutTime,
  buildExercisesToAdd,
} from "./workoutChoice.service";

type Navigation = NativeStackNavigationProp<RootStackParamList, "workoutChoice">;
type Route = RouteProp<RootStackParamList, "workoutChoice">;

type WorkoutItem = {
  key: number;
  name: string;
  /** « 35 min · 6 exercices » */
  summary: string;
  icon: IconName;
  onPress: () => void;
};

export function useWorkoutChoiceScreen(navigation: Navigation, route: Route) {
  const { name } = route.params;
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [workouts, setWorkouts] = useState<WorkoutAPI[]>([]);

  useEffect(() => {
    setIsLoading(true);
    fetchWorkoutsByDifficulty(name).then((data) => {
      setWorkouts(data);
      setIsLoading(false);
    });
  }, []);

  const handleNavigateToSummary = (exercicesData: WorkoutAPI["exercices"]) => {
    dispatch(resetWorkoutCreation());
    const exercisesToAdd = buildExercisesToAdd(exercicesData);
    dispatch(addAllExercise(exercisesToAdd));
    navigation.navigate("workoutSummary", {
      backTo: "workoutChoice",
      name,
    });
  };

  const handleBack = () => navigation.navigate("WorkoutDifficulty", undefined, { pop: true });

  const workoutItems: WorkoutItem[] = workouts.map((data, i) => ({
    key: i,
    name: data.name,
    summary: `${calculateWorkoutTime(data.exercices)} min · ${formatExerciseCount(data.exercices.length)}`,
    icon: getWorkoutLogoIcon(data.image),
    onPress: () => handleNavigateToSummary(data.exercices),
  }));

  return {
    name,
    isLoading,
    workoutItems,
    handleBack,
  };
}
