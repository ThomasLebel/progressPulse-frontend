import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DefaultTheme, NavigationContainer, Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HankenGrotesk_400Regular } from "@expo-google-fonts/hanken-grotesk/400Regular";
import { HankenGrotesk_500Medium } from "@expo-google-fonts/hanken-grotesk/500Medium";
import { HankenGrotesk_600SemiBold } from "@expo-google-fonts/hanken-grotesk/600SemiBold";
import { HankenGrotesk_700Bold } from "@expo-google-fonts/hanken-grotesk/700Bold";
import { BlurTargetView } from "expo-blur";
import { useFonts } from "expo-font";
import * as Notifications from "expo-notifications";
import { LinearGradient } from "expo-linear-gradient";
import * as SplashScreen from "expo-splash-screen";
import { createRef, useEffect, useState } from "react";
import { HostInstance, Platform, StyleSheet, View } from "react-native";
import { initialWindowMetrics, SafeAreaProvider } from "react-native-safe-area-context";
import { enableScreens } from "react-native-screens";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { persistReducer, persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import currentWorkout from "./reducers/currentWorkout";
import exerciseCatalog from "./reducers/exerciseCatalog";
import timer from "./reducers/timer";
import user from "./reducers/user";
import workoutCreation from "./reducers/workoutCreation";
import workouts from "./reducers/workouts";
import workoutsHistory from "./reducers/workoutsHistory";

import LogoutSheet from "./components/LogoutSheet";
import TabBar from "./components/TabBar";
import {
  BACKGROUND_GRADIENT,
  BACKGROUND_GRADIENT_LOCATIONS,
  COLORS,
  FONTS,
} from "./constants/theme";
import AllExercisesScreen from "./pages/stats/AllExercisesScreen";
import AllWorkoutsScreen from "./pages/stats/AllWorkoutsScreen";
import ExercicesChoiceScreen from "./pages/workoutCreation/ExercicesChoiceScreen";
import ExerciceScreen from "./pages/workoutExecution/ExerciceScreen";
import ExerciseSetupGate from "./pages/setup/ExerciseSetupScreen";
import ExercisesByMuscleScreen from "./pages/stats/ExercisesByMuscleScreen";
import ExerciseStatsScreen from "./pages/stats/ExerciseStatsScreen";
import HistoryScreen from "./pages/stats/HistoryScreen";
import HystoryWorkoutScreen from "./pages/stats/HistoryWorkoutsScreen";
import HomeScreen from "./pages/tabs/HomeScreen";
import MuscleGroupScreen from "./pages/workoutCreation/MuscleGroupScreen";
import PasswordForgottenScreen from "./pages/auth/PasswordForgottenScreen";
import ProgressStatsScreen from "./pages/stats/ProgressStatsScreen";
import SettingsScreen from "./pages/tabs/SettingsScreen";
import SigninScreen from "./pages/auth/SigninScreen";
import SignupScreen from "./pages/auth/SignupScreen";
import SongScreen from "./pages/settings/SongScreen";
import AddExerciseScreen from "./pages/workoutExecution/AddExerciseScreen";
import ReplaceExerciseScreen from "./pages/workoutExecution/ReplaceExerciseScreen";
import StartWorkoutScreen from "./pages/workoutExecution/StartWorkoutScreen";
import TimerScreen from "./pages/workoutExecution/TimerScreen";
import WeightScreen from "./pages/tabs/WeightScreen";
import WorkoutChoiceScreen from "./pages/workoutCreation/WorkoutChoiceScreen";
import WorkoutDifficultyScreen from "./pages/workoutCreation/WorkoutDifficultyScreen";
import WorkoutEndingScreen from "./pages/workoutExecution/WorkoutEndingScreen";
import WorkoutSummaryScreen from "./pages/workoutCreation/WorkoutSummaryScreen";
import WorkoutTypeScreen from "./pages/workoutCreation/WorkoutTypeScreen";
import { RootStackParamList, TabParamList } from "./models/navigation";
import { RootState } from "./reducers/store.types";
import { getSessionExercises } from "./services/currentSession";
import { navigationRef } from "./utils/navigationRef";
import { requestNotificationPermissions } from "./utils/notifications";
import { configureAudioMode } from "./utils/sounds";

// L'écran de démarrage reste affiché jusqu'au premier rendu de l'app, polices comprises.
SplashScreen.preventAutoHideAsync();

// Désactivé par défaut sur le web : les onglets déjà visités s'y superposaient.
if (Platform.OS === "web") enableScreens();

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Clé séparée : sur Android, AsyncStorage ne relit pas une valeur de plus de 2 Mo environ,
// et l'historique des séances grossit déjà dans la clé principale.
const exerciseCatalogConfig = {
  key: "progressPulseExerciseCatalog",
  storage: AsyncStorage,
};

const reducers = combineReducers({
  user,
  workouts,
  workoutCreation,
  currentWorkout,
  workoutsHistory,
  timer,
  exerciseCatalog: persistReducer(exerciseCatalogConfig, exerciseCatalog),
});
const persistConfig = {
  key: "progressPulse",
  storage: AsyncStorage,
  blacklist: ["exerciseCatalog"],
};
const store = configureStore({
  reducer: persistReducer(persistConfig, reducers),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

const persistor = persistStore(store);

/** Un exercice temporaire n'existe plus une fois la séance terminée ou l'exercice remplacé. */
function isExerciseAvailable(workoutID: string, exerciseID: string) {
  const { workouts, currentWorkout }: RootState = store.getState();
  const workout = workouts.value.find((w) => w._id === workoutID);
  return getSessionExercises(workout, currentWorkout.value).some(
    (e) => e.exercise._id === exerciseID,
  );
}

const navigationTheme: Theme = {
  dark: true,
  fonts: DefaultTheme.fonts,
  colors: {
    background: "transparent",
    primary: COLORS.primary,
    card: COLORS.cardBackground,
    text: COLORS.textPrimary,
    border: "transparent",
    notification: COLORS.primary,
  },
};

const TAB_NAMES: (keyof TabParamList)[] = ["Weight", "ProgressStats", "Home", "Settings"];

const TabNavigator = () => {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  // Sur Android, la barre d'onglets ne sait flouter qu'un `BlurTargetView` : un par onglet.
  const [blurTargets] = useState(
    () => new Map(TAB_NAMES.map((name) => [name as string, createRef<HostInstance>()])),
  );

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: "transparent" },
        }}
        screenLayout={({ route, children }) => (
          <BlurTargetView ref={blurTargets.get(route.name)} style={{ flex: 1 }}>
            {children}
          </BlurTargetView>
        )}
        tabBar={(props) => (
          <TabBar
            {...props}
            blurTarget={blurTargets.get(props.state.routeNames[props.state.index])!}
            onQuit={() => setIsLogoutOpen(true)}
          />
        )}
      >
        <Tab.Screen name="Weight" component={WeightScreen} />
        <Tab.Screen name="ProgressStats" component={ProgressStatsScreen} />
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
      <LogoutSheet isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
    </>
  );
};

export default function App() {
  const [areFontsLoaded, fontError] = useFonts({
    [FONTS.regular]: HankenGrotesk_400Regular,
    [FONTS.medium]: HankenGrotesk_500Medium,
    [FONTS.semiBold]: HankenGrotesk_600SemiBold,
    [FONTS.bold]: HankenGrotesk_700Bold,
  });

  useEffect(() => {
    requestNotificationPermissions();
    configureAudioMode();

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data as {
          exerciseID?: string;
          workoutID?: string;
        };
        if (
          data?.exerciseID &&
          data?.workoutID &&
          navigationRef.isReady() &&
          isExerciseAvailable(data.workoutID, data.exerciseID)
        ) {
          navigationRef.navigate(
            "timer",
            { exerciseID: data.exerciseID, workoutID: data.workoutID },
            { pop: true },
          );
        }
      },
    );

    return () => subscription.remove();
  }, []);

  // En cas d'échec, l'app s'ouvre quand même, avec la police du système.
  if (!areFontsLoaded && !fontError) return null;

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <View style={{ flex: 1 }} onLayout={() => SplashScreen.hide()}>
            <LinearGradient
              colors={BACKGROUND_GRADIENT}
              locations={BACKGROUND_GRADIENT_LOCATIONS}
              style={StyleSheet.absoluteFill}
            />
            <ExerciseSetupGate>
              <NavigationContainer ref={navigationRef} theme={navigationTheme}>
                <Stack.Navigator
                  screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: "transparent" },
                  }}
                >
                  <Stack.Screen name="Signin" component={SigninScreen} />
                  <Stack.Screen
                    name="passwordForgotten"
                    component={PasswordForgottenScreen}
                  />
                  <Stack.Screen name="Signup" component={SignupScreen} />
                  <Stack.Screen
                    name="TabNavigator"
                    component={TabNavigator}
                    options={{ gestureEnabled: false }}
                  />
                  <Stack.Screen name="song" component={SongScreen} />
                  <Stack.Screen name="WorkoutType" component={WorkoutTypeScreen} />
                  <Stack.Screen
                    name="WorkoutDifficulty"
                    component={WorkoutDifficultyScreen}
                  />
                  <Stack.Screen
                    name="workoutChoice"
                    component={WorkoutChoiceScreen}
                  />
                  <Stack.Screen
                    name="workoutSummary"
                    component={WorkoutSummaryScreen}
                  />
                  <Stack.Screen name="muscleGroup" component={MuscleGroupScreen} />
                  <Stack.Screen
                    name="exercicesChoices"
                    component={ExercicesChoiceScreen}
                  />
                  <Stack.Screen
                    name="startWorkout"
                    component={StartWorkoutScreen}
                  />
                  <Stack.Screen
                    name="exercice"
                    component={ExerciceScreen}
                    // Sinon, glisser entre les dernières performances peut faire revenir en arrière.
                    options={{ gestureEnabled: false }}
                  />
                  <Stack.Screen name="addExercise" component={AddExerciseScreen} />
                  <Stack.Screen
                    name="replaceExercise"
                    component={ReplaceExerciseScreen}
                  />
                  {/* Geste retour iOS désactivé : il se déclenchait en glissant sur la molette du pas. */}
                  <Stack.Screen
                    name="timer"
                    component={TimerScreen}
                    options={{ gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="workoutEnding"
                    component={WorkoutEndingScreen}
                  />
                  <Stack.Screen
                    name="historyWorkout"
                    component={HystoryWorkoutScreen}
                  />
                  <Stack.Screen name="history" component={HistoryScreen} />
                  <Stack.Screen
                    name="exerciseStats"
                    component={ExerciseStatsScreen}
                  />
                  <Stack.Screen
                    name="allExercises"
                    component={AllExercisesScreen}
                  />
                  <Stack.Screen name="allWorkouts" component={AllWorkoutsScreen} />
                  <Stack.Screen
                    name="exercisesByMuscle"
                    component={ExercisesByMuscleScreen}
                  />
                </Stack.Navigator>
              </NavigationContainer>
            </ExerciseSetupGate>
          </View>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
