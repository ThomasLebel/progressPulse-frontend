import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { resetCurrentWorkout } from "../../../reducers/currentWorkout";
import { RootState } from "../../../reducers/store.types";
import { addWorkout } from "../../../reducers/workoutsHistory";
import { cancelTimerNotifications } from "../../../utils/notifications";
import { postWorkoutHistory } from "./workoutEndingScreen.api";
import { buildWorkoutPayload } from "./workoutEndingScreen.service";

type WorkoutEndingNavProp = NativeStackNavigationProp<RootStackParamList, "workoutEnding">;
type WorkoutEndingRouteProp = RouteProp<RootStackParamList, "workoutEnding">;

export function useWorkoutEndingScreen(
  navigation: WorkoutEndingNavProp,
  route: WorkoutEndingRouteProp,
) {
  const { workoutID } = route.params;
  const dispatch = useDispatch();
  const currentWorkout = useSelector((state: RootState) => state.currentWorkout.value);
  const workoutName = useSelector(
    (state: RootState) => state.workouts.value.find((w) => w._id === workoutID)?.name,
  );

  const [note, setNote] = useState(0);
  const [ressenti, setRessenti] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }, []);

  return {
    workoutName,
    note,
    setNote,
    ressenti,
    setRessenti,
    isSaving,
    hasFailed,

    /** La séance en cours n'est vidée qu'une fois enregistrée sur le serveur. */
    async save() {
      setHasFailed(false);
      setIsSaving(true);
      try {
        const data = await postWorkoutHistory(buildWorkoutPayload(currentWorkout, note, ressenti));
        if (!data.workoutAdded) throw new Error("Séance non enregistrée");
        dispatch(addWorkout(data.workoutAdded));
        dispatch(resetCurrentWorkout());
        cancelTimerNotifications();
        navigation.navigate("TabNavigator", { screen: "Home" }, { pop: true });
      } catch {
        setHasFailed(true);
      } finally {
        setIsSaving(false);
      }
    },

    goBack: () => navigation.navigate("startWorkout", { workoutID }, { pop: true }),
  };
}
