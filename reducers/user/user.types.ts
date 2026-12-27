import { WeightEntry, FitnessTarget, SoundName } from '../../shared/types';

export interface UserState {
  token: string | null;
  username: string | null;
  email: string | null;
  sound: SoundName | null;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
  statsPeriod: string;
  /** Pas des boutons − et + de la charge. Absent tant que l'utilisateur n'en a pas choisi. */
  weightStep?: number;
  /** Même chose pour les exercices cardio (résistance, inclinaison, vitesse). */
  cardioStep?: number;
}

export interface SetWeightStepPayload {
  isCardio: boolean;
  step: number;
}

export interface LoginPayload {
  token: string;
  username: string;
  email: string;
  sound: SoundName;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
}
