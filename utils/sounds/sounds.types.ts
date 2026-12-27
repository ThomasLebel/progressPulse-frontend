import { SoundName } from "../../shared/types";

// "Silencieux" n'a pas de fichier audio : il ne joue rien.
export type PlayableSoundName = Exclude<SoundName, "Silencieux">;

export type SoundMap = Record<PlayableSoundName, number>;
