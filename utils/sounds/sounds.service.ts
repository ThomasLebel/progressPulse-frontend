import { AudioPlayer, createAudioPlayer } from "expo-audio";
import { SoundName } from "../../shared/types";
import sounds from "./sounds";

/**
 * Crée un lecteur audio pour le son donné et le lance.
 * Retourne `null` si le son est "Silencieux" ou absent : rien n'est joué.
 */
export function playSoundByName(soundName: SoundName | null): AudioPlayer | null {
  if (!soundName || soundName === "Silencieux") return null;
  const player = createAudioPlayer(sounds[soundName]);
  player.play();
  return player;
}
