import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import EmptyState from "../../../components/EmptyState";
import { StatTile } from "../../../components/Metrics";
import Rows from "../../../components/Rows";
import { RootStackParamList } from "../../../models/navigation";
import StatsLayout from "../StatsLayout";
import SessionTable from "./components/SessionTable";
import VolumeChart from "./components/VolumeChart";
import { formatProgression, formatVolume } from "./exerciseStatsScreen.service";
import { styles } from "./ExerciseStatsScreen.styles";
import { useExerciseStatsScreen } from "./useExerciseStatsScreen";

type Props = NativeStackScreenProps<RootStackParamList, "exerciseStats">;

export default function ExerciseStatsScreen({ navigation, route }: Props) {
  const {
    exerciseName,
    muscleGroup,
    isCardio,
    selectedPeriod,
    setSelectedPeriod,
    sessionCount,
    totalVolume,
    averageVolume,
    volumeChart,
    volumeProgression,
    lastPerformance,
    bestPerformance,
    handleBack,
  } = useExerciseStatsScreen(navigation, route);

  if (!lastPerformance) {
    return (
      <StatsLayout title={exerciseName} onBack={handleBack}>
        <EmptyState
          icon="stats"
          title="Aucune donnée pour cet exercice"
          text="Fais-le dans une séance pour suivre ta progression."
        />
      </StatsLayout>
    );
  }

  return (
    <StatsLayout
      title={exerciseName}
      subtitle={isCardio ? muscleGroup : [muscleGroup, "charges en kg"].filter(Boolean).join(" · ")}
      period={selectedPeriod}
      onChangePeriod={setSelectedPeriod}
      onBack={handleBack}
    >
      {/* Le volume n'a pas de sens pour le cardio, donc la meilleure séance non plus. */}
      <SessionTable
        last={lastPerformance}
        best={isCardio ? null : bestPerformance}
        isCardio={isCardio}
      />
      {sessionCount === 0 ? (
        <Text style={styles.message}>Aucune séance sur cette période.</Text>
      ) : (
        <>
          <View style={styles.tiles}>
            <StatTile label={sessionCount > 1 ? "séances" : "séance"} value={String(sessionCount)} />
            {!isCardio && volumeProgression !== null && (
              <StatTile
                label="depuis la 1re séance"
                value={formatProgression(volumeProgression)}
              />
            )}
          </View>
          {!isCardio &&
            (volumeChart.points.length > 0 ? (
              <>
                <VolumeChart chart={volumeChart} />
                <Rows
                  rows={[
                    { label: "Volume total soulevé", value: formatVolume(totalVolume) },
                    { label: "Moyenne par séance", value: formatVolume(averageVolume) },
                  ]}
                />
              </>
            ) : (
              <Text style={styles.message}>Pas de données de charge pour cet exercice.</Text>
            ))}
        </>
      )}
    </StatsLayout>
  );
}
