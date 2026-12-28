import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import ChoiceCard from "../../../components/ChoiceCard";
import Loader from "../../../components/Loader";
import { RootStackParamList } from "../../../models/navigation";
import CreationLayout from "../CreationLayout";
import { useWorkoutChoiceScreen } from "./useWorkoutChoiceScreen";
import { styles } from "./WorkoutChoiceScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "workoutChoice">;

export default function WorkoutChoiceScreen({ navigation, route }: Props) {
  const { name, isLoading, workoutItems, handleBack } = useWorkoutChoiceScreen(
    navigation,
    route
  );

  return (
    <CreationLayout
      title={name}
      subtitle="Choisis ta séance, elle s’ajoutera à ton accueil."
      onBack={handleBack}
    >
      <View style={styles.choices}>
        {workoutItems.map((item) => (
          <ChoiceCard
            key={item.key}
            icon={item.icon}
            title={item.name}
            text={item.summary}
            actionLabel="Ajouter"
            onPress={item.onPress}
          />
        ))}
      </View>
      {isLoading && (
        <View style={styles.loader}>
          <Loader />
        </View>
      )}
    </CreationLayout>
  );
}
