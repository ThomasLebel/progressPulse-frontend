import { ComponentProps } from "react";
import { SectionList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SPACING } from "../../constants/theme";
import { Exercise } from "../../shared/types";
import muscleGroupIcons from "../../utils/muscleGroupIcons";
import ActionBar from "../ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../BottomBarLayout";
import ExerciseRow from "../ExerciseRow";
import FilterChips from "../FilterChips";
import SearchField from "../SearchField";
import { styles } from "./ExercisePicker.styles";
import ExercisePickerEmpty from "./ExercisePickerEmpty";
import { ExerciseSearch } from "./useExerciseSearch";

const ALL_MUSCLES = "";
const MUSCLE_FILTERS = [
  { label: "Tous", value: ALL_MUSCLES },
  ...muscleGroupIcons.map(({ name }) => ({ label: name, value: name })),
];

export interface ExerciseSection {
  title: string;
  data: Exercise[];
}

interface ExercisePickerProps {
  title: string;
  subtitle: string;
  search: ExerciseSearch;
  /** Résultats de `search`, sans section vide. */
  sections: ExerciseSection[];
  /** Exercices de la séance : grisés, ils ne peuvent pas être choisis deux fois. */
  sessionExerciseIDs: string[];
  rowIcon: "plus" | "chevronDroite";
  onSelect: (exercise: Exercise) => void;
  onBack: () => void;
  action?: ComponentProps<typeof ActionBar>["action"];
}

/** Écran de choix d'un exercice : recherche, filtre par muscle et liste. */
export default function ExercisePicker({
  title,
  subtitle,
  search,
  sections,
  sessionExerciseIDs,
  rowIcon,
  onSelect,
  onBack,
  action,
}: ExercisePickerProps) {
  const { top } = useSafeAreaInsets();
  const bottomSpace = useBottomBarSpace();

  return (
    <BottomBarLayout
      header={
        <View style={[styles.header, { paddingTop: top + SPACING.s8 }]}>
          <View style={styles.titles}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
          <SearchField
            placeholder="Rechercher un exercice"
            value={search.query}
            onChangeText={search.setQuery}
          />
          <FilterChips
            options={MUSCLE_FILTERS}
            selected={search.muscleGroup ?? ALL_MUSCLES}
            onSelect={(value) => search.setMuscleGroup(value || null)}
          />
        </View>
      }
      renderBar={(blurTarget) => (
        <ActionBar blurTarget={blurTarget} onBack={onBack} action={action} />
      )}
    >
      <SectionList
        sections={sections}
        extraData={sessionExerciseIDs}
        keyExtractor={(exercise) => exercise._id}
        contentContainerStyle={[styles.listContent, { paddingBottom: bottomSpace }]}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            {sessionExerciseIDs.includes(item._id) ? (
              <ExerciseRow
                exerciseID={item._id}
                name={item.name}
                detail="Déjà dans la séance"
                state={{ type: "unavailable" }}
              />
            ) : (
              <ExerciseRow
                exerciseID={item._id}
                name={item.name}
                detail={item.muscleGroupe}
                state={{ type: "available", icon: rowIcon }}
                onPress={() => onSelect(item)}
              />
            )}
          </View>
        )}
        renderSectionFooter={() => <View style={styles.sectionEnd} />}
        ListEmptyComponent={
          <ExercisePickerEmpty
            isLoading={search.isLoading}
            isCatalogEmpty={search.catalog.length === 0}
            onRetry={search.reload}
          />
        }
      />
    </BottomBarLayout>
  );
}
