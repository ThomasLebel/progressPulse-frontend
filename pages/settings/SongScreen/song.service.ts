import { SoundName } from "../../../shared/types";

const SOUND_NAMES: SoundName[] = [
  "Alarm",
  "Ring",
  "Notification",
  "Ring de boxe",
  "Féerique",
  "Silencieux",
];

export const SOUND_OPTIONS = SOUND_NAMES.map((name) => ({ value: name, label: name }));
