import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Button from "../../../components/Button";
import Card from "../../../components/Card";
import ExercisePhoto from "../../../components/ExercisePhoto";
import Metrics from "../../../components/Metrics";
import { COLORS } from "../../../constants/theme";
import { RootStackParamList } from "../../../models/navigation";
import InstructionsSheet from "./components/InstructionsSheet";
import LastPerformances from "./components/LastPerformances";
import { styles } from "./ExerciceScreen.styles";
import { useExercice } from "./useExercice";

type Props = NativeStackScreenProps<RootStackParamList, "exercice">;

/** Repères du dégradé de la maquette : bas de la photo, puis fin du fondu. */
const PHOTO_END = 330;
const FADE_END = 460;

export default function ExerciceScreen({ navigation, route }: Props) {
  const exercise = useExercice(navigation, route);
  const bottomSpace = useBottomBarSpace();
  const { height } = useWindowDimensions();
  const [areInstructionsOpen, setAreInstructionsOpen] = useState(false);

  return (
    <>
      {Platform.OS === "ios" && <StatusBar barStyle="dark-content" />}
      <BottomBarLayout
        renderBar={(blurTarget) => (
          <ActionBar
            blurTarget={blurTarget}
            onBack={exercise.goBack}
            action={{
              label: exercise.isCardio ? "Démarrer" : `Valider la série ${exercise.currentSet}`,
              icon: exercise.isCardio ? "chevronDroite" : "valider",
              onPress: exercise.goToTimer,
            }}
          />
        )}
      >
        <LinearGradient
          colors={[COLORS.bgPhoto, COLORS.bgPhoto, COLORS.bgMid, COLORS.bgBottom]}
          locations={[0, PHOTO_END / height, FADE_END / height, 1]}
          style={StyleSheet.absoluteFill}
        />
        <ScrollView
          bounces={false}
          contentContainerStyle={{ paddingBottom: bottomSpace }}
          showsVerticalScrollIndicator={false}
        >
          <ExercisePhoto exerciseID={exercise.exerciseID} name={exercise.name} />
          <View style={styles.content}>
            <Text style={styles.title} accessibilityRole="header">
              {exercise.name}
            </Text>
            <View style={styles.subtitleRow}>
              <Text style={styles.muscleGroup}>{exercise.muscleGroup}</Text>
              {exercise.instructions.length > 0 && (
                <Button
                  variant="link"
                  label="Instructions"
                  onPress={() => setAreInstructionsOpen(true)}
                />
              )}
            </View>
            <Card style={styles.metrics}>
              <Metrics metrics={exercise.metrics} />
            </Card>
            {exercise.lastPerformances.length > 0 && (
              <LastPerformances
                performances={exercise.lastPerformances}
                isCardio={exercise.isCardio}
              />
            )}
          </View>
        </ScrollView>
      </BottomBarLayout>
      <InstructionsSheet
        isOpen={areInstructionsOpen}
        exerciseName={exercise.name}
        steps={exercise.instructions}
        onClose={() => setAreInstructionsOpen(false)}
      />
    </>
  );
}
