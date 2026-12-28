import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import LinkRow from "../../../components/LinkRow";
import MuscleTile from "../../../components/MuscleTile";
import { RootStackParamList } from "../../../models/navigation";
import muscleGroupIcons from "../../../utils/muscleGroupIcons";
import StatsLayout from "../StatsLayout";
import { styles } from "./ExercisesByMuscleScreen.styles";
import { useExercisesByMuscleScreen } from "./useExercisesByMuscleScreen";

type Props = NativeStackScreenProps<RootStackParamList, "exercisesByMuscle">;

export default function ExercisesByMuscleScreen({ navigation }: Props) {
  const { handleSelectMuscleGroup, handleSelectAll, handleBack } =
    useExercisesByMuscleScreen(navigation);

  return (
    <StatsLayout title="Par muscle" onBack={handleBack}>
      <View style={styles.grid}>
        {muscleGroupIcons.map(({ name, source }) => (
          <View key={name} style={styles.tile}>
            <MuscleTile name={name} source={source} onPress={() => handleSelectMuscleGroup(name)} />
          </View>
        ))}
      </View>
      <LinkRow label="Tous les groupes" onPress={handleSelectAll} />
    </StatsLayout>
  );
}
