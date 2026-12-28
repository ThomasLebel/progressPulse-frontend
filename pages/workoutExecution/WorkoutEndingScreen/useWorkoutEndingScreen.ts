import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootStackParamList } from "../../../models/navigation";
import { resetCurrentWorkout } from "../../../reducers/currentWorkout";
import { RootState } from "../../../reducers/store.types";
import { setMissedCounts } from "../../../reducers/workouts";
import { addWorkout } from "../../../reducers/workoutsHistory";
import { useSession } from "../../../services/currentSession";
import { cancelTimerNotifications } from "../../../utils/notifications";
import { postWorkoutHistory } from "./workoutEndingScreen.api";
import { buildWorkoutPayload, getMissedCounts } from "./workoutEndingScreen.service";

type WorkoutEndingNavProp = NativeStackNavigationProp<RootStackParamList, "workoutEnding">;
type WorkoutEndingRouteProp = RouteProp<RootStackParamList, "workoutEnding">;

export function useWorkoutEndingScreen(
  navigation: WorkoutEndingNavProp,
  route: WorkoutEndingRouteProp,
) {
  const { workoutID } = route.params;
  const dispatch = useDispatch();
  const currentWorkout = useSelector((state: RootState) => state.currentWorkout.value);
  const { workout, exercises } = useSession(workoutID);

  const [note, setNote] = useState(0);
  const [ressenti, setRessenti] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }, []);

  return {
    workoutName: workout?.name,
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
        const missedCounts = getMissedCounts(exercises, currentWorkout);
        const data = await postWorkoutHistory(
          buildWorkoutPayload(currentWorkout, note, ressenti, missedCounts),
        );
        if (!data.workoutAdded) throw new Error("Séance non enregistrée");
        dispatch(addWorkout(data.workoutAdded));
        dispatch(setMissedCounts({ workoutID, missedCounts }));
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
