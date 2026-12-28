import { NativeStackScreenProps } from "@react-navigation/native-stack";
import EmptyState from "../../../components/EmptyState";
import LinkRow from "../../../components/LinkRow";
import { RootStackParamList } from "../../../models/navigation";
import StatsLayout from "../StatsLayout";
import { useHistoryScreen } from "./useHistoryScreen";

type Props = NativeStackScreenProps<RootStackParamList, "history">;

export default function HistoryScreen({ navigation }: Props) {
  const { history, uniqueWorkoutNames, navigateToStats, navigateToWorkout } =
    useHistoryScreen(navigation);

  return (
    <StatsLayout
      title="Suivi de séance"
      subtitle="Retrouve le détail de chaque séance."
      onBack={navigateToStats}
    >
      {history.length === 0 ? (
        <EmptyState
          icon="stats"
          title="Aucune séance pour l'instant"
          text="Lance une séance pour commencer ton suivi personnalisé."
        />
      ) : (
        ["Toutes les séances", ...uniqueWorkoutNames].map((name, index) => (
          <LinkRow key={index} label={name} onPress={() => navigateToWorkout(name)} />
        ))
      )}
    </StatsLayout>
  );
}
