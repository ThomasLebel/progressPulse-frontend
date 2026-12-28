import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import { RootStackParamList } from "../../../models/navigation";
import { StatsHeader, statsLayoutStyles } from "../StatsLayout";
import HistoryCard from "./components/HistoryCard";
import { useHistoryWorkoutsScreen } from "./useHistoryWorkoutsScreen";

type Props = NativeStackScreenProps<RootStackParamList, "historyWorkout">;

export default function HistoryWorkoutsScreen({ navigation, route }: Props) {
  const { workoutName, sortedWorkouts, openIndexes, toggleWorkout, navigateBack } =
    useHistoryWorkoutsScreen(navigation, route);
  const { top } = useSafeAreaInsets();
  const paddingBottom = useBottomBarSpace();

  // `FlatList` et non `StatsLayout` : l'historique complet peut compter des centaines de cartes.
  return (
    <BottomBarLayout
      renderBar={(blurTarget) => <ActionBar blurTarget={blurTarget} onBack={navigateBack} />}
    >
      <FlatList
        style={{ marginTop: top }}
        contentContainerStyle={[statsLayoutStyles.content, { paddingBottom }]}
        showsVerticalScrollIndicator={false}
        data={sortedWorkouts}
        extraData={openIndexes}
        keyExtractor={(_workout, index) => String(index)}
        ListHeaderComponent={<StatsHeader title={workoutName} />}
        renderItem={({ item, index }) => (
          <HistoryCard
            workout={item}
            isOpen={openIndexes.includes(index)}
            onToggle={() => toggleWorkout(index)}
          />
        )}
      />
    </BottomBarLayout>
  );
}
