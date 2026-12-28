import { NativeStackScreenProps } from "@react-navigation/native-stack";
import EmptyState from "../../../components/EmptyState";
import RankList from "../../../components/RankList";
import { RootStackParamList } from "../../../models/navigation";
import StatsLayout from "../StatsLayout";
import { useAllExercisesScreen } from "./useAllExercisesScreen";

type Props = NativeStackScreenProps<RootStackParamList, "allExercises">;

export default function AllExercisesScreen({ navigation, route }: Props) {
  const { title, exercises, selectedPeriod, handleSetPeriod, handlePress, handleBack } =
    useAllExercisesScreen(navigation, route);

  return (
    <StatsLayout
      title={title}
      period={selectedPeriod}
      onChangePeriod={handleSetPeriod}
      onBack={handleBack}
    >
      {exercises.length > 0 ? (
        <RankList
          items={exercises.map(({ name, muscleGroupe, count }) => ({
            name,
            detail: muscleGroupe,
            count,
          }))}
          onPress={handlePress}
        />
      ) : (
        <EmptyState
          icon="haltere"
          title="Aucun exercice sur cette période"
          text="Choisis une autre période ou lance une séance."
        />
      )}
    </StatsLayout>
  );
}
