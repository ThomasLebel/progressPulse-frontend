import { ScrollView, Text, useWindowDimensions, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomBarSpace } from "../../../components/BottomBarLayout";
import Button from "../../../components/Button";
import Card from "../../../components/Card";
import EmptyState from "../../../components/EmptyState";
import Metrics from "../../../components/Metrics";
import ProgressBar from "../../../components/ProgressBar";
import Rows from "../../../components/Rows";
import { useReduceMotion } from "../../../utils/useReduceMotion";
import AddWeightSheet from "./AddWeightSheet";
import TargetWeightSheet from "./TargetWeightSheet";
import { useWeightScreen } from "./useWeightScreen";
import { formatTargetDate, formatWeight, getWeightHistoryRows } from "./weight.service";
import WeightChart from "./WeightChart";
import { styles } from "./WeightScreen.styles";

export default function WeightScreen() {
  const screen = useWeightScreen();
  const isNarrow = useWindowDimensions().width < 360;
  const isMotionReduced = useReduceMotion();
  const { top } = useSafeAreaInsets();
  const bottomBarSpace = useBottomBarSpace();

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: bottomBarSpace }]}
      >
        <Text style={styles.title} accessibilityRole="header">
          Suivi de poids
        </Text>

        <Card>
          <Metrics
            metrics={[
              { label: "Départ", value: formatWeight(screen.startWeight) },
              { label: "Actuel", value: formatWeight(screen.currentWeight) },
              { label: "Objectif", value: formatWeight(screen.targetWeight) },
            ]}
          />
          {!!screen.targetWeight && (
            <View style={styles.progress}>
              <View style={styles.progressTexts}>
                <Text style={styles.targetDate}>{formatTargetDate(screen.targetDate)}</Text>
                <Text style={styles.percent}>{screen.progressPercent} %</Text>
              </View>
              <ProgressBar value={screen.progressValue} />
            </View>
          )}
        </Card>

        <View style={styles.actions}>
          <Button
            variant="secondary"
            size="sheet"
            label="Objectif"
            accessibilityLabel="Définir un objectif de poids"
            onPress={screen.openTargetSheet}
            style={[styles.targetButton, isNarrow && styles.targetButtonNarrow]}
          />
          <Button
            variant="primary"
            size="sheet"
            icon="plus"
            label="Ajouter mon poids"
            onPress={screen.openWeightSheet}
            style={styles.addButton}
          />
        </View>

        {screen.weights.length === 0 ? (
          <View style={styles.section}>
            <EmptyState
              icon="poids"
              title="Aucune pesée pour l’instant"
              text="Ajoute ton poids pour suivre ton évolution."
            />
          </View>
        ) : (
          <>
            <WeightChart weights={screen.weights} />
            <View style={styles.section}>
              <Text style={styles.sectionTitle} accessibilityRole="header">
                Historique
              </Text>
              <Rows rows={getWeightHistoryRows(screen.weights)} />
            </View>
          </>
        )}
      </ScrollView>

      {screen.showConfetti && !isMotionReduced && (
        <ConfettiCannon count={50} origin={{ x: 0, y: 0 }} fadeOut fallSpeed={2000} />
      )}

      <AddWeightSheet
        isOpen={screen.openSheet === "weight"}
        weight={screen.weightInput}
        onChangeWeight={screen.setWeightInput}
        error={screen.error}
        isSaving={screen.isSaving}
        onClose={screen.closeSheet}
        onSubmit={screen.handleAddWeight}
      />
      <TargetWeightSheet
        isOpen={screen.openSheet === "target"}
        form={screen.targetForm}
        onChange={screen.changeTargetForm}
        error={screen.error}
        isSaving={screen.isSaving}
        onClose={screen.closeSheet}
        onSubmit={screen.handleSaveTarget}
      />
    </View>
  );
}
