import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import ChoiceCard from "../../../components/ChoiceCard";
import { RootStackParamList } from "../../../models/navigation";
import CreationLayout from "../CreationLayout";
import { useWorkoutTypeScreen } from "./useWorkoutTypeScreen";
import { styles } from "./WorkoutTypeScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "WorkoutType">;

export default function WorkoutTypeScreen({ navigation }: Props) {
  const { handleGoHome, handleGoToPersonalized, handleGoToPredefined } =
    useWorkoutTypeScreen(navigation);

  return (
    <CreationLayout
      title="Nouvelle séance"
      subtitle="Choisis tes exercices toi-même, ou prends une séance déjà prête."
      onBack={handleGoHome}
    >
      <View style={styles.choices}>
        <ChoiceCard
          icon="haltere"
          title="Séance personnalisée"
          text="Construis ta séance"
          onPress={handleGoToPersonalized}
        />
        <ChoiceCard
          icon="programme"
          title="Séance prédéfinie"
          text="Programme guidé par niveau"
          onPress={handleGoToPredefined}
        />
      </View>
    </CreationLayout>
  );
}
