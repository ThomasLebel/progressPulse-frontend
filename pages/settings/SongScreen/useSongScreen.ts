import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AudioPlayer } from "expo-audio";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { changeSound } from "../../../reducers/user";
import { playSoundByName } from "../../../utils/sounds";
import { RootState } from "../../../reducers/store.types";
import { RootStackParamList } from "../../../models/navigation";
import { changeSoundApi } from "./song.api";
import { getSoundNames } from "./song.service";
import { SoundName } from "../../../shared/types";

type SongNavigationProp = NativeStackNavigationProp<RootStackParamList, "song">;

export function useSongScreen(navigation: SongNavigationProp) {
  const [soundChoice, setSoundChoice] = useState<SoundName | null>(null);
  const [currentSound, setCurrentSound] = useState<AudioPlayer | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const user = useSelector((state: RootState) => state.user.value);
  const dispatch = useDispatch();

  useEffect(() => {
    setSoundChoice(user.sound);
  }, []);

  const stopSound = async () => {
    if (currentSound) {
      currentSound.pause();
      currentSound.remove();
    }
  };

  const playSound = async (soundName: SoundName) => {
    if (currentSound) {
      currentSound.pause();
      currentSound.remove();
    }
    setCurrentSound(playSoundByName(soundName));
  };

  const validateSoundAndNavigate = async () => {
    if (currentSound) {
      await stopSound();
    }
    if (!soundChoice) return;
    setIsLoading(true);
    const data = await changeSoundApi(user.token as string, soundChoice);
    if (data.result === false) {
      setSoundChoice(null);
      navigation.navigate("TabNavigator", { screen: "Settings" }, { pop: true });
      setIsLoading(false);
    } else {
      dispatch(changeSound(data.soundUpdated!));
      setSoundChoice(null);
      navigation.navigate("TabNavigator", { screen: "Settings" }, { pop: true });
      setIsLoading(false);
    }
  };

  const handleChangeSound = (soundName: SoundName) => {
    if (!soundName) return;
    setSoundChoice(soundName);
    playSound(soundName);
  };

  return {
    soundChoice,
    isLoading,
    soundNames: getSoundNames(),
    validateSoundAndNavigate,
    handleChangeSound,
  };
}
