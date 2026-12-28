export interface TimerState {
  /** Exercice auquel appartient le minuteur. */
  exerciseID: string | null;
  /** Durée réglée, en secondes : c'est elle qui est enregistrée avec la série. */
  restTime: number;
  /** Durée de l'anneau plein, en secondes. */
  totalTime: number;
  /** Heure de fin du décompte (epoch ms). `null` s'il ne tourne pas. */
  endsAt: number | null;
  /** Temps restant en pause, en ms. 0 : décompte terminé. `null` : pas en pause. */
  pausedRemaining: number | null;
  /** Série déjà enregistrée dont c'est le repos. `null` tant que la saisie n'est pas enregistrée. */
  savedSet: number | null;
}

export interface InitTimerPayload {
  exerciseID: string;
  restTime: number;
}

export interface TimerNowPayload {
  /** Heure actuelle (epoch ms). */
  now: number;
}

export interface AdjustTimerPayload extends TimerNowPayload {
  /** Secondes à ajouter, négatives pour en retirer. */
  delta: number;
  /** Durée réglée maximale, en secondes. */
  max: number;
}
