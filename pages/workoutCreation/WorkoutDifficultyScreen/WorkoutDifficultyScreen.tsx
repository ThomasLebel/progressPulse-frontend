import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import ChoiceCard from "../../../components/ChoiceCard";
import { RootStackParamList } from "../../../models/navigation";
import CreationLayout from "../CreationLayout";
import { useWorkoutDifficultyScreen } from "./useWorkoutDifficultyScreen";
import { styles } from "./WorkoutDifficultyScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "WorkoutDifficulty">;

export default function WorkoutDifficultyScreen({ navigation }: Props) {
  const { difficultyOptions, handleNavigateToWorkout, handleGoBack } =
    useWorkoutDifficultyScreen(navigation);

  return (
    <CreationLayout
      title="Ton niveau"
      subtitle="Indique-le pour voir les séances adaptées."
      onBack={handleGoBack}
    >
      <View style={styles.choices}>
        {difficultyOptions.map(({ id, name, icon, subText }) => (
          <ChoiceCard
            key={id}
            icon={icon}
            title={name}
            text={subText}
            onPress={() => handleNavigateToWorkout(name)}
          />
        ))}
      </View>
    </CreationLayout>
  );
}
