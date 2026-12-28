import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useRef } from "react";
import { ScrollView, ScrollViewInstance, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import AlertMessage from "../../../components/AlertMessage";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Card from "../../../components/Card";
import IconBadge from "../../../components/IconBadge";
import Rating from "../../../components/Rating";
import TextField from "../../../components/TextField";
import { RootStackParamList } from "../../../models/navigation";
import Confetti from "./components/Confetti";
import { useWorkoutEndingScreen } from "./useWorkoutEndingScreen";
import { styles } from "./WorkoutEndingScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "workoutEnding">;

/** Entre l'encoche et le trophée. */
const TOP_SPACE = 40;

export default function WorkoutEndingScreen({ navigation, route }: Props) {
  const ending = useWorkoutEndingScreen(navigation, route);
  const scrollView = useRef<ScrollViewInstance>(null);
  const { top } = useSafeAreaInsets();
  const isNarrow = useWindowDimensions().width < 360;
  const bottomSpace = useBottomBarSpace();

  return (
    <BottomBarLayout
      renderBar={(blurTarget) => (
        <ActionBar
          blurTarget={blurTarget}
          onBack={ending.goBack}
          action={{
            label: ending.isSaving
              ? "Enregistrement…"
              : isNarrow
                ? "Enregistrer"
                : "Enregistrer ma séance",
            icon: "valider",
            isDisabled: ending.isSaving,
            onPress: ending.save,
          }}
        />
      )}
    >
      <Confetti />
      <ScrollView
        ref={scrollView}
        // Sur un petit écran, l'erreur apparaîtrait sous la barre.
        onContentSizeChange={() => {
          if (ending.hasFailed) scrollView.current?.scrollToEnd();
        }}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingTop: top + TOP_SPACE, paddingBottom: bottomSpace },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <IconBadge icon="trophy" iconSize={28} size={72} />
          <Text style={styles.title} accessibilityRole="header">
            Séance terminée !
          </Text>
          <Text style={styles.workoutName}>{ending.workoutName}</Text>
        </View>
        <Card style={styles.card}>
          <Text style={styles.question}>Comment s’est passée ta séance ?</Text>
          <Rating value={ending.note || null} onChange={ending.setNote} />
        </Card>
        <TextField
          label="Ton ressenti"
          placeholder="Ce qui a bien marché, ce qui a coincé…"
          multiline
          maxLength={200}
          value={ending.ressenti}
          onChangeText={ending.setRessenti}
        />
        {ending.hasFailed && (
          <View style={styles.error}>
            <AlertMessage message="Ta séance n’a pas pu être enregistrée. Vérifie ta connexion puis réessaie." />
          </View>
        )}
      </ScrollView>
    </BottomBarLayout>
  );
}
