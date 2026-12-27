import { AudioPlayer } from "expo-audio";
import { useState } from "react";
import { useSelector } from "react-redux";

import { RootState } from "../../../../reducers/store.types";
import { playSoundByName } from "../../../../utils/sounds";

/** Son de fin de timer choisi par l'utilisateur. */
export function useTimerSound() {
  const soundName = useSelector((state: RootState) => state.user.value.sound);
  const [currentSound, setCurrentSound] = useState<AudioPlayer | null>(null);

  function stop() {
    if (currentSound) {
      currentSound.pause();
      currentSound.remove();
    }
  }

  return {
    stop,

    play() {
      stop();
      setCurrentSound(playSoundByName(soundName));
    },
  };
}
