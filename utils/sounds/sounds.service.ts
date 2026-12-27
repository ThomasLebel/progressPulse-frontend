import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from "expo-audio";
import { SoundName } from "../../shared/types";
import sounds from "./sounds";

/**
 * Configure la session audio de l'app, à appeler une fois au démarrage.
 * `mixWithOthers` : les sons du timer jouent par-dessus la musique en cours
 * (Spotify, Apple Music…) sans la mettre en pause.
 */
export async function configureAudioMode(): Promise<void> {
  await setAudioModeAsync({
    interruptionMode: "mixWithOthers",
    playsInSilentMode: true,
  });
}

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
