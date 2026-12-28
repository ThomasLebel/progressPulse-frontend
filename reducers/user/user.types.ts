import { WeightEntry, FitnessTarget, SoundName } from '../../shared/types';

export interface UserState {
  token: string | null;
  username: string | null;
  email: string | null;
  sound: SoundName | null;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
  statsPeriod: string;
  /** Pas des boutons − et + en cardio (résistance, inclinaison, vitesse). Absent tant que l'utilisateur n'en a pas choisi. */
  cardioStep?: number;
}

export interface LoginPayload {
  token: string;
  username: string;
  email: string;
  sound: SoundName;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
}
