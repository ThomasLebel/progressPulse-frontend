import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "../../../../../components/Icon";
import Rows from "../../../../../components/Rows";
import { ExercisePerformance, formatSet, formatShortDate } from "../../exercice.service";
import { styles } from "./LastPerformances.styles";
import { usePerformancePager } from "./usePerformancePager";

interface LastPerformancesProps {
  /** De la plus récente à la plus ancienne. Au moins une. */
  performances: ExercisePerformance[];
  isCardio: boolean;
}

/** Dernières séances de l'exercice, une à la fois : on glisse ou on touche les flèches. */
export default function LastPerformances({ performances, isCardio }: LastPerformancesProps) {
  const pager = usePerformancePager(performances.length);

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2} accessibilityRole="header">
          Dernières performances
        </Text>
        <View style={styles.pager}>
          <PagerButton
            icon="precedent"
            label="Séance précédente"
            isDisabled={pager.index === performances.length - 1}
            onPress={() => pager.goTo(pager.index + 1)}
          />
          <Text style={styles.date} accessibilityLiveRegion="polite">
            {formatShortDate(performances[pager.index].date)}
          </Text>
          <PagerButton
            icon="suivant"
            label="Séance suivante"
            isDisabled={pager.index === 0}
            onPress={() => pager.goTo(pager.index - 1)}
          />
        </View>
      </View>
      <ScrollView
        ref={pager.scrollRef}
        horizontal
        pagingEnabled
        scrollEnabled={performances.length > 1}
        showsHorizontalScrollIndicator={false}
        contentOffset={pager.initialOffset}
        onMomentumScrollEnd={pager.onScrollEnd}
        style={styles.pages}
        contentContainerStyle={styles.pagesContent}
      >
        {/* La plus récente à droite, comme les flèches. */}
        {performances
          .map(({ sets }, index) => (
            <View
              key={index}
              style={[styles.page, { width: pager.pageWidth }]}
              // Les séances hors de l'écran ne sont pas lues par le lecteur d'écran.
              accessibilityElementsHidden={index !== pager.index}
              importantForAccessibility={index === pager.index ? "auto" : "no-hide-descendants"}
            >
              <Rows
                rows={sets.map((set, i) => ({
                  label: `Série ${i + 1}`,
                  value: formatSet(set, isCardio),
                }))}
              />
            </View>
          ))
          .reverse()}
      </ScrollView>
    </View>
  );
}

interface PagerButtonProps {
  icon: "precedent" | "suivant";
  label: string;
  isDisabled: boolean;
  onPress: () => void;
}

function PagerButton({ icon, label, isDisabled, onPress }: PagerButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.button, isDisabled && styles.buttonDisabled]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled }}
    >
      <Icon name={icon} size={16} />
    </TouchableOpacity>
  );
}
