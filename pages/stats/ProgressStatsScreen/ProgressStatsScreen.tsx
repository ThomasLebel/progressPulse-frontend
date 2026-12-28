import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Card from "../../../components/Card";
import LinkRow from "../../../components/LinkRow";
import Loader from "../../../components/Loader";
import { StatTile } from "../../../components/Metrics";
import MonthBars from "../../../components/MonthBars";
import { RootStackParamList } from "../../../models/navigation";
import { StatsHeader, statsLayoutStyles } from "../StatsLayout";
import TopCard from "./components/TopCard";
import { styles } from "./ProgressStatsScreen.styles";
import { useProgressStatsScreen } from "./useProgressStatsScreen";

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList>;
}

export default function ProgressStatsScreen({ navigation }: Props) {
  const {
    isLoading,
    totalWorkouts,
    avgWorkoutsPerWeek,
    barChartData,
    chartTitle,
    topExercises,
    topWorkouts,
    handleNavigateToExercise,
    handleNavigateToWorkout,
    handleNavigateToAllExercises,
    handleNavigateToAllWorkouts,
    handleNavigateToExercisesByMuscle,
    handleNavigateToHistory,
    selectedPeriod,
    setSelectedPeriod,
  } = useProgressStatsScreen(navigation);
  const { top } = useSafeAreaInsets();
  const paddingBottom = useBottomBarSpace();

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <Loader />
      </View>
    );
  }

  return (
    <ScrollView
      style={{ marginTop: top }}
      contentContainerStyle={[statsLayoutStyles.content, { paddingBottom }]}
      showsVerticalScrollIndicator={false}
    >
      <StatsHeader
        title="Ma progression"
        period={selectedPeriod}
        onChangePeriod={setSelectedPeriod}
      />
      <View style={styles.row}>
        <StatTile
          label={totalWorkouts > 1 ? "séances effectuées" : "séance effectuée"}
          value={String(totalWorkouts)}
        />
        <StatTile label="par semaine" value={String(avgWorkoutsPerWeek)} />
      </View>
      <Card style={styles.chart}>
        <Text style={styles.chartTitle} accessibilityRole="header">
          {chartTitle}
        </Text>
        <MonthBars bars={barChartData} />
      </Card>
      <LinkRow label="Statistiques par exercice" onPress={handleNavigateToExercisesByMuscle} />
      <View style={styles.row}>
        <TopCard
          title="Mes exercices"
          items={topExercises.slice(0, 3)}
          onPress={handleNavigateToExercise}
          onSeeAll={handleNavigateToAllExercises}
          seeAllLabel="Voir tous les exercices"
        />
        <TopCard
          title="Mes séances"
          items={topWorkouts.slice(0, 3)}
          onPress={handleNavigateToWorkout}
          onSeeAll={handleNavigateToAllWorkouts}
          seeAllLabel="Voir toutes les séances"
        />
      </View>
      <LinkRow label="Suivi de séance" onPress={handleNavigateToHistory} />
    </ScrollView>
  );
}
