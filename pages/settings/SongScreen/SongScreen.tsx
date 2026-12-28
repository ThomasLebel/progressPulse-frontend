import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import { ChoiceList } from "../../../components/OptionList";
import { RootStackParamList } from "../../../models/navigation";
import { SOUND_OPTIONS } from "./song.service";
import { styles } from "./SongScreen.styles";
import { useSongScreen } from "./useSongScreen";

type Props = NativeStackScreenProps<RootStackParamList, "song">;

export default function SongScreen({ navigation }: Props) {
  const { soundChoice, selectSound, goBack } = useSongScreen(navigation);
  const { top } = useSafeAreaInsets();
  const bottomBarSpace = useBottomBarSpace();

  return (
    <BottomBarLayout
      renderBar={(blurTarget) => <ActionBar blurTarget={blurTarget} onBack={goBack} />}
    >
      <ScrollView
        style={[styles.container, { marginTop: top }]}
        contentContainerStyle={[styles.content, { paddingBottom: bottomBarSpace }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title} accessibilityRole="header">
          Son du minuteur
        </Text>
        <Text style={styles.text}>La sonnerie que tu entends à la fin de chaque exercice.</Text>
        <ChoiceList
          accessibilityLabel="Son du minuteur"
          options={SOUND_OPTIONS}
          selected={soundChoice}
          onSelect={selectSound}
        />
      </ScrollView>
    </BottomBarLayout>
  );
}
