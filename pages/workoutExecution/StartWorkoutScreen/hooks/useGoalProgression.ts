import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { RootStackParamList } from "../../../../models/navigation";
import {
  PerformanceSetInput,
  SessionExercise,
} from "../../../../reducers/currentWorkout/currentWorkout.types";
import { RootState } from "../../../../reducers/store.types";
import { useSession } from "../../../../services/currentSession";
import {
  areSetsDone,
  countMisses,
  getLowerGoal,
  getNextGoal,
  getOutcome,
  GoalProposal,
  MISSES_BEFORE_LOWERING,
  toCustomSets,
  useDefaultWeightStep,
} from "../../../../services/progression";
import { useGoalSave } from "./useGoalSave";

/** Le retour du minuteur doit être fini : iOS n'ouvre pas de popup pendant une transition. */
const OPEN_DELAY_MS = 600;

/** Copie du moment : la popup ne change pas quand le nouvel objectif est enregistré. */
export interface GoalResult {
  type: "reached" | "tooHard";
  exercise: SessionExercise;
  doneSets: PerformanceSetInput[];
  weightStep: number;
  /** Absent : rien à proposer, ou exercice ajouté pour cette fois, sans objectif au programme. */
  proposal: GoalProposal | null;
}

/** Une fois l'exercice terminé, félicite et propose le palier suivant, ou de redescendre. */
export function useGoalProgression(params: RootStackParamList["startWorkout"]) {
  const { workoutID, finishedExerciseID } = params;
  const { exercises, isInProgress } = useSession(workoutID);
  const { performances, date, updatedGoals } = useSelector(
    (state: RootState) => state.currentWorkout.value,
  );
  const exercise = exercises.find((e) => e.exercise._id === finishedExerciseID);
  const defaultWeightStep = useDefaultWeightStep(exercise?.exercise);
  const { isSaving, hasFailed, clearError, save } = useGoalSave();
  // Conservé à la fermeture : la popup reste affichée pendant l'animation.
  const [result, setResult] = useState<GoalResult | null>(null);
  const [proposal, setProposal] = useState<GoalProposal | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  // Le minuteur peut ramener deux fois ici pour le même exercice, par exemple par sa notification.
  const shown = useRef(new Set<string>());

  function getResult(): GoalResult | null {
    const doneSets = performances.find((p) => p.exercise === finishedExerciseID)?.sets;
    if (!isInProgress || !exercise || !doneSets || !areSetsDone(exercise, doneSets)) return null;
    if (updatedGoals?.includes(exercise.exercise._id)) return null;

    const weightStep = exercise.weightStep ?? defaultWeightStep;
    const isInProgram = exercise.programExerciseID === exercise.exercise._id;
    const base = { exercise, doneSets, weightStep };

    if (getOutcome(exercise, doneSets) === "reached") {
      const next = getNextGoal(exercise, doneSets, weightStep);
      return { ...base, type: "reached", proposal: isInProgram ? next : null };
    }
    // Après un refus, on ne repropose qu'au bout de trois nouvelles séances.
    const misses = countMisses(exercise, doneSets);
    if (!isInProgram || misses === 0 || misses % MISSES_BEFORE_LOWERING !== 0) return null;
    const lower = getLowerGoal(exercise, doneSets, weightStep);
    return lower && { ...base, type: "tooHard", proposal: lower };
  }

  function show() {
    const key = `${date}-${finishedExerciseID}`;
    const found = shown.current.has(key) ? null : getResult();
    if (!found) return;
    shown.current.add(key);
    clearError();
    setResult(found);
    setProposal(found.proposal);
    setIsOpen(true);
  }

  const latestShow = useRef(show);
  useEffect(() => {
    latestShow.current = show;
  });
  useEffect(() => {
    if (!params.finishedExerciseID) return;
    const timeout = setTimeout(() => latestShow.current(), OPEN_DELAY_MS);
    return () => clearTimeout(timeout);
    // `params` change à chaque retour, même pour un exercice refait dans une nouvelle séance.
  }, [params]);

  return {
    result,
    proposal,
    isOpen,
    isSaving,
    hasFailed,
    close: () => setIsOpen(false),

    changeProposal(changes: Partial<GoalProposal>) {
      setProposal((current) => current && { ...current, ...changes });
    },

    async accept() {
      if (!result || !proposal) return;
      const isSaved = await save({
        workoutID,
        exerciseID: result.exercise.exercise._id,
        customSets: toCustomSets(proposal),
        rest: proposal.rest,
      });
      if (isSaved) setIsOpen(false);
    },
  };
}
