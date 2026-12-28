import { useCallback, useRef, useState } from "react";
import { useStore } from "react-redux";
import { AudioPlayer } from "expo-audio";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../models/navigation";
import { RootState } from "../../../reducers/store.types";
import { changeSound } from "../../../reducers/user";
import { SoundName } from "../../../shared/types";
import { playSoundByName } from "../../../utils/sounds";
import { changeSoundApi } from "./song.api";

type SongNavigationProp = NativeStackNavigationProp<RootStackParamList, "song">;

export function useSongScreen(navigation: SongNavigationProp) {
  const store = useStore<RootState>();
  const [soundChoice, setSoundChoice] = useState(store.getState().user.value.sound);
  /** Dernier choix, lu en quittant l'écran. `null` si rien n'a été touché. */
  const latestChoice = useRef<SoundName | null>(null);
  const preview = useRef<AudioPlayer | null>(null);

  const stopPreview = () => {
    preview.current?.pause();
    preview.current?.remove();
    preview.current = null;
  };

  const selectSound = (soundName: SoundName) => {
    latestChoice.current = soundName;
    setSoundChoice(soundName);
    stopPreview();
    preview.current = playSoundByName(soundName);
  };

  /** Affiché tout de suite dans Réglages, et annulé si le serveur ne l'enregistre pas. */
  const saveSound = async () => {
    const newSound = latestChoice.current;
    latestChoice.current = null;
    const { token, sound: previousSound } = store.getState().user.value;
    if (!token || !newSound || newSound === previousSound) return;

    store.dispatch(changeSound(newSound));
    const data = await changeSoundApi(token, newSound).catch(() => null);
    if (data?.result) return;

    const user = store.getState().user.value;
    if (user.token === token && user.sound === newSound && previousSound) {
      store.dispatch(changeSound(previousSound));
    }
  };

  // Couvre toutes les sorties : bouton Retour, geste d'iOS et bouton retour d'Android.
  useFocusEffect(
    useCallback(
      () => () => {
        stopPreview();
        saveSound();
      },
      [],
    ),
  );

  const goBack = () => navigation.navigate("TabNavigator", { screen: "Settings" }, { pop: true });

  return { soundChoice, selectSound, goBack };
}
