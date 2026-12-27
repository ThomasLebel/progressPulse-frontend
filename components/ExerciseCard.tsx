import { FontAwesome6 } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { COLORS } from "../constants/theme";
import { RootState } from "../reducers/store.types";
import ExerciseImage from "./ExerciseImage";

interface ExerciseCardProps {
  exerciseName: string;
  muscleGroup: string;
  numberOfSets: number;
  numberOfReps: number;
  weight: number;
  restMinutes: number;
  restSeconds: number;
  isEditable?: boolean;
  exerciseID: string;
  openModalCustomSets?: (
    exerciseName: string,
    exerciseID: string,
    weight: number,
    numberOfReps: number,
    numberOfSets: number,
    restMinutes: number,
    restSeconds: number,
    muscleGroup: string,
  ) => void;
  handleDelete?: (exerciseID: string) => void;
  startExercise?: (exerciseID: string) => void;
  /** Affiche le bouton ⋮ pendant la séance, tant que l'exercice n'est pas terminé. */
  openMenu?: () => void;
  accessibilityLabel?: string;
}

const ExerciseCard = ({
  exerciseName,
  muscleGroup,
  numberOfSets,
  numberOfReps,
  weight,
  restMinutes,
  restSeconds,
  isEditable = true,
  exerciseID,
  openModalCustomSets,
  handleDelete,
  startExercise,
  openMenu,
  accessibilityLabel,
}: ExerciseCardProps) => {
  const currentWorkout = useSelector(
    (state: RootState) => state.currentWorkout.value,
  );
  const currentExercise = currentWorkout.performances.find(
    (e) => e.exercise === exerciseID,
  );

  const isCompleted =
    !!currentExercise && currentExercise.sets.length >= numberOfSets;
  const hasMenu = !!openMenu && !isCompleted;

  const handleUpdate = () => {
    if (openModalCustomSets) {
      openModalCustomSets(
        exerciseName,
        exerciseID,
        weight,
        numberOfReps,
        numberOfSets,
        restMinutes,
        restSeconds,
        muscleGroup,
      );
    }
  };

  const handlePress = () => {
    if (!isEditable && !isCompleted && startExercise) startExercise(exerciseID);
  };

  const isCardio = muscleGroup === "Cardio";

  return (
    <TouchableOpacity
      activeOpacity={isEditable ? 1 : 0.8}
      onPress={handlePress}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint="Vous serez redirigé vers une nouvelle page pour avoir plus détails sur l'exercice"
      style={styles.wrapper}
    >
      <View style={[styles.card, isCompleted && styles.cardCompleted]}>
        <View style={styles.imageContainer}>
          <ExerciseImage exerciseID={exerciseID} style={styles.image} />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {exerciseName}
          </Text>

          <View style={styles.statsRow}>
            {!isCardio && (
              <>
                <View style={styles.statItem}>
                  <FontAwesome6 name="list" size={11} color={COLORS.accent} />
                  <Text style={styles.statText}>
                    <Text style={styles.statValue}>{numberOfSets}</Text> séries
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <FontAwesome6
                    name="arrows-rotate"
                    size={11}
                    color={COLORS.accent}
                  />
                  <Text style={styles.statText}>
                    <Text style={styles.statValue}>{numberOfReps}</Text> reps
                  </Text>
                </View>
              </>
            )}
            <View style={styles.statItem}>
              <FontAwesome6
                name="weight-hanging"
                size={11}
                color={COLORS.accent}
              />
              <Text style={styles.statText}>
                <Text style={styles.statValue}>{weight}</Text>
                {!isCardio && " kg"}
              </Text>
            </View>
            <View style={styles.statItem}>
              <FontAwesome6 name="clock" size={11} color={COLORS.accent} />
              <Text style={styles.statText}>
                <Text style={styles.statValue}>{restMinutes}</Text>
                {isCardio ? "h " : "min "}
                <Text style={styles.statValue}>{restSeconds}</Text>
                {isCardio ? "min" : "sec"}
              </Text>
            </View>
          </View>
        </View>

        {isEditable ? (
          <View style={styles.actionContainer}>
            <TouchableOpacity
              onPress={handleUpdate}
              accessibilityLabel="Modifier les données de l'exercice"
              accessibilityHint="Permet d'ouvrir une modale"
              style={styles.actionBtn}
            >
              <FontAwesome6
                name="pencil"
                size={18}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete && handleDelete(exerciseID)}
              accessibilityLabel="Supprimer l'exercice de la séance"
              style={styles.actionBtn}
            >
              <FontAwesome6
                name="trash"
                size={18}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[styles.statusContainer, hasMenu && styles.withMenu]}>
            <FontAwesome6
              name={isCompleted ? "check-circle" : "circle-play"}
              size={32}
              color={isCompleted ? COLORS.primary : COLORS.textSecondary}
            />
            {hasMenu && (
              <TouchableOpacity
                onPress={openMenu}
                accessibilityLabel={`Options de l'exercice ${exerciseName}`}
                style={styles.menuBtn}
              >
                <FontAwesome6
                  name="ellipsis-vertical"
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ExerciseCard;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 16,
    height: 110,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    overflow: "hidden",
  },
  cardCompleted: {
    borderColor: COLORS.primary,
  },
  accentBar: {
    width: 4,
    height: "100%",
    backgroundColor: COLORS.primary,
  },
  imageContainer: {
    marginLeft: 14,
    width: 66,
    height: 66,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 66,
    height: 66,
  },
  textContainer: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 10,
    justifyContent: "center",
    gap: 8,
  },
  title: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  statValue: {
    color: COLORS.textPrimary,
    fontWeight: "600",
  },
  actionContainer: {
    paddingHorizontal: 14,
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
  },
  statusContainer: {
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  withMenu: {
    paddingRight: 2,
  },
  menuBtn: {
    width: 44,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtn: {
    padding: 10,
  },
});
