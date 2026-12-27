import { useState } from 'react';
import { Exercise } from '../../../../shared/types';

/** Menu d'options d'un exercice pendant la séance. */
export function useExerciseMenu() {
  // Conservé à la fermeture : le titre reste affiché pendant l'animation.
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  return {
    exercise,
    isOpen,

    open(selected: Exercise) {
      setExercise(selected);
      setIsOpen(true);
    },

    close() {
      setIsOpen(false);
    },
  };
}
