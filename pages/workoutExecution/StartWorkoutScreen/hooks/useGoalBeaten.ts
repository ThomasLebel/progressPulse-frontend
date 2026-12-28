import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { RootStackParamList } from "../../../../models/navigation";
import {
  PerformanceSetInput,
  SessionExercise,
} from "../../../../reducers/currentWorkout/currentWorkout.types";
import { RootState } from "../../../../reducers/store.types";
import { useSession } from "../../../../services/currentSession";
import { getGoalFromSets, isGoalBeaten } from "../goalBeaten.service";
import { useGoalSave } from "./useGoalSave";

/** Le retour du minuteur doit être fini : iOS n'ouvre pas de popup pendant une transition. */
const OPEN_DELAY_MS = 600;

/** Copie de l'objectif dépassé : la popup ne change pas quand le nouveau est enregistré. */
export interface BeatenGoal {
  exercise: SessionExercise;
  doneSets: PerformanceSetInput[];
  /** Faux pour un exercice ajouté ou remplacé pour cette fois : le programme n'a pas son objectif. */
  isInProgram: boolean;
}

/** Félicite quand l'exercice terminé dépasse son objectif, et propose d'en faire le nouveau. */
export function useGoalBeaten(params: RootStackParamList["startWorkout"]) {
  const { workoutID, finishedExerciseID } = params;
  const { exercises, isInProgress } = useSession(workoutID);
  const { performances, date } = useSelector((state: RootState) => state.currentWorkout.value);
  const { isSaving, hasFailed, clearError, save } = useGoalSave();
  // Conservé à la fermeture : la popup reste affichée pendant l'animation.
  const [beaten, setBeaten] = useState<BeatenGoal | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  // Le minuteur peut ramener deux fois ici pour le même exercice, par exemple par sa notification.
  const celebrated = useRef(new Set<string>());

  function celebrate() {
    const key = `${date}-${finishedExerciseID}`;
    const exercise = exercises.find((e) => e.exercise._id === finishedExerciseID);
    const doneSets = performances.find((p) => p.exercise === finishedExerciseID)?.sets;
    if (!isInProgress || !exercise || !doneSets || celebrated.current.has(key)) return;
    if (!isGoalBeaten(exercise, doneSets)) return;
    celebrated.current.add(key);
    clearError();
    setBeaten({
      exercise,
      doneSets,
      isInProgram: exercise.programExerciseID === exercise.exercise._id,
    });
    setIsOpen(true);
  }

  const latestCelebrate = useRef(celebrate);
  useEffect(() => {
    latestCelebrate.current = celebrate;
  });
  useEffect(() => {
    if (!params.finishedExerciseID) return;
    const timeout = setTimeout(() => latestCelebrate.current(), OPEN_DELAY_MS);
    return () => clearTimeout(timeout);
    // `params` change à chaque retour, même pour un exercice refait dans une nouvelle séance.
  }, [params]);

  return {
    beaten,
    isOpen,
    isSaving,
    hasFailed,
    close: () => setIsOpen(false),

    async updateGoal() {
      if (!beaten) return;
      const isSaved = await save({
        workoutID,
        exerciseID: beaten.exercise.exercise._id,
        ...getGoalFromSets(beaten.exercise, beaten.doneSets),
      });
      if (isSaved) setIsOpen(false);
    },
  };
}
