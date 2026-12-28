import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Button from "../../../components/Button";
import CurrentSessionCard from "../../../components/CurrentSessionCard";
import EmptyState from "../../../components/EmptyState";
import SessionCard, { AddSessionCard } from "../../../components/SessionCard";
import { RootStackParamList } from "../../../models/navigation";
import { styles } from "./HomeScreen.styles";
import { useHomeScreen } from "./useHomeScreen";

export default function HomeScreen({
  navigation,
}: {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}) {
  const {
    username,
    isEmpty,
    currentSession,
    sessions,
    handleAddWorkout,
    handleWorkoutNavigation,
  } = useHomeScreen(navigation);
  const { top } = useSafeAreaInsets();
  const bottomBarSpace = useBottomBarSpace();

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomBarSpace }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.greeting} accessibilityRole="header">
          Hello {username},
        </Text>
        <Text style={styles.subtitle}>prêt pour un nouvel entraînement ?</Text>

        {currentSession && (
          <View style={styles.currentSession}>
            <CurrentSessionCard
              name={currentSession.name}
              completedExercises={currentSession.completedExercises}
              totalExercises={currentSession.totalExercises}
              onResume={() => handleWorkoutNavigation(currentSession._id)}
            />
          </View>
        )}

        {isEmpty ? (
          <View style={styles.empty}>
            <EmptyState
              icon="haltere"
              title="Aucune séance pour l’instant"
              text="Crée ta séance et commence l’entraînement."
            />
            <Button
              variant="primary"
              size="sheet"
              icon="plus"
              label="Ajouter une séance"
              onPress={handleAddWorkout}
            />
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Mes séances
            </Text>
            <View style={styles.grid}>
              {sessions.map(({ _id, ...session }) => (
                <View key={_id} style={styles.cell}>
                  <SessionCard {...session} onPress={() => handleWorkoutNavigation(_id)} />
                </View>
              ))}
              <View style={styles.cell}>
                <AddSessionCard onPress={handleAddWorkout} />
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
