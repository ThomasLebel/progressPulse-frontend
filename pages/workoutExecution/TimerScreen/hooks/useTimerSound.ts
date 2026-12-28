import { AudioPlayer } from "expo-audio";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../reducers/store.types";
import { playSoundByName } from "../../../../utils/sounds";

/** Son de fin de timer choisi par l'utilisateur. */
export function useTimerSound() {
  const soundName = useSelector((state: RootState) => state.user.value.sound);
  const player = useRef<AudioPlayer | null>(null);

  function stop() {
    player.current?.pause();
    player.current?.remove();
    player.current = null;
  }

  return {
    stop,

    play() {
      stop();
      player.current = playSoundByName(soundName);
    },
  };
}
