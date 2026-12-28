import { StyleSheet, View } from "react-native";
import Button from "../Button";
import EmptyState from "../EmptyState";
import Loader from "../Loader";
import { SPACING } from "../../constants/theme";

interface ExercisePickerEmptyProps {
  isLoading: boolean;
  /** Le catalogue n'a encore jamais pu être récupéré. */
  isCatalogEmpty: boolean;
  onRetry: () => void;
}

/** À la place de la liste : chargement, exercices absents du téléphone ou recherche sans résultat. */
export default function ExercisePickerEmpty({
  isLoading,
  isCatalogEmpty,
  onRetry,
}: ExercisePickerEmptyProps) {
  if (isLoading) {
    return (
      <View style={styles.loading}>
        <Loader />
      </View>
    );
  }
  if (!isCatalogEmpty) {
    return (
      <EmptyState
        icon="recherche"
        title="Aucun exercice trouvé"
        text="Essaie un autre nom ou un autre muscle."
      />
    );
  }
  return (
    <View style={styles.missing}>
      <EmptyState
        icon="alerte"
        title="Les exercices ne sont pas encore sur ton téléphone"
        text="Connecte-toi à internet puis réessaie."
      />
      <Button variant="secondary" label="Réessayer" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    paddingTop: SPACING.s34,
  },
  missing: {
    gap: SPACING.s16,
  },
});
