import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import MuscleTile from "../../../components/MuscleTile";
import { RootStackParamList } from "../../../models/navigation";
import muscleGroupIcons from "../../../utils/muscleGroupIcons";
import CreationLayout from "../CreationLayout";
import { styles } from "./MuscleGroupScreen.styles";
import { useMuscleGroupScreen } from "./useMuscleGroupScreen";

type Props = NativeStackScreenProps<RootStackParamList, "muscleGroup">;

export default function MuscleGroupScreen({ navigation }: Props) {
  const { exerciseCount, handleFinish, handleNavigateToExercice, handleBack } =
    useMuscleGroupScreen(navigation);

  return (
    <CreationLayout
      title="Exercices"
      subtitle={exerciseCount}
      onBack={handleBack}
      action={{ label: "Voir le récap", icon: "chevronDroite", onPress: handleFinish }}
    >
      <View style={styles.tiles}>
        {muscleGroupIcons.map((group) => (
          <View key={group.name} style={styles.tile}>
            <MuscleTile {...group} onPress={() => handleNavigateToExercice(group.name)} />
          </View>
        ))}
      </View>
    </CreationLayout>
  );
}
