import { WeightEntry, FitnessTarget, SoundName } from '../../shared/types';

export interface UserState {
  token: string | null;
  username: string | null;
  email: string | null;
  sound: SoundName | null;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
  statsPeriod: string;
}

export interface LoginPayload {
  token: string;
  username: string;
  email: string;
  sound: SoundName;
  weight: WeightEntry[];
  target: FitnessTarget | Record<string, never>;
}
