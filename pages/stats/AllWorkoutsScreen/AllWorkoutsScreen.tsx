import { NativeStackScreenProps } from "@react-navigation/native-stack";
import EmptyState from "../../../components/EmptyState";
import RankList from "../../../components/RankList";
import { RootStackParamList } from "../../../models/navigation";
import StatsLayout from "../StatsLayout";
import { formatExerciseCount } from "../ProgressStatsScreen/progressStatsScreen.service";
import { useAllWorkoutsScreen } from "./useAllWorkoutsScreen";

type Props = NativeStackScreenProps<RootStackParamList, "allWorkouts">;

export default function AllWorkoutsScreen({ navigation }: Props) {
  const { workouts, selectedPeriod, handleSetPeriod, handlePress, handleBack } =
    useAllWorkoutsScreen(navigation);

  return (
    <StatsLayout
      title="Toutes les séances"
      period={selectedPeriod}
      onChangePeriod={handleSetPeriod}
      onBack={handleBack}
    >
      {workouts.length > 0 ? (
        <RankList
          items={workouts.map(({ name, exerciseCount, count }) => ({
            name,
            detail: formatExerciseCount(exerciseCount),
            count,
          }))}
          onPress={handlePress}
        />
      ) : (
        <EmptyState
          icon="haltere"
          title="Aucune séance sur cette période"
          text="Choisis une autre période ou lance une séance."
        />
      )}
    </StatsLayout>
  );
}
