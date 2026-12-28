import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addWeight, updateTarget } from "../../../reducers/user";
import { RootState } from "../../../reducers/store.types";
import { getServerErrorMessage } from "../../../utils/serverError";
import {
  computeProgressPercent,
  computeProgressValue,
  getCurrentWeight,
  getDefaultTargetForm,
  getDefaultWeight,
  getStartWeight,
  TargetForm,
} from "./weight.service";
import { apiAddWeight, apiWeightTarget } from "./weightScreen.api";

const NETWORK_ERROR = "Pas de réseau. Vérifie ta connexion et réessaie.";

type WeightSheet = "weight" | "target";

export function useWeightScreen() {
  const user = useSelector((state: RootState) => state.user.value);
  const dispatch = useDispatch();

  const [openSheet, setOpenSheet] = useState<WeightSheet | null>(null);
  const [weightInput, setWeightInput] = useState(() => getDefaultWeight(user.weight));
  const [targetForm, setTargetForm] = useState(() =>
    getDefaultTargetForm(user.weight, user.target),
  );
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentWeight = getCurrentWeight(user.weight);
  const startWeight = getStartWeight(user.weight, user.target);
  const targetWeight = user.target.weight;
  const hasProgress = !!currentWeight && !!targetWeight;
  const progressValue = hasProgress
    ? computeProgressValue(startWeight, currentWeight, targetWeight)
    : 0;
  const progressPercent = hasProgress
    ? computeProgressPercent(startWeight, currentWeight, targetWeight)
    : 0;

  useEffect(() => {
    if (progressValue !== 1) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowConfetti(true);
  }, [user.weight, user.target]);

  const openWeightSheet = () => {
    setWeightInput(getDefaultWeight(user.weight));
    setError("");
    setOpenSheet("weight");
  };

  const openTargetSheet = () => {
    setTargetForm(getDefaultTargetForm(user.weight, user.target));
    setError("");
    setOpenSheet("target");
  };

  const closeSheet = () => setOpenSheet(null);

  const changeTargetForm = (changes: Partial<TargetForm>) =>
    setTargetForm((form) => ({ ...form, ...changes }));

  /** Garde la popup ouverte et la saisie en cas d'échec. */
  const save = async <Response extends { result: boolean; error?: string }>(
    request: Promise<Response>,
    onSuccess: (data: Response) => void,
  ) => {
    setError("");
    setIsSaving(true);
    const data = await request.catch((err: unknown): null => {
      console.error("weight fetch error:", err);
      return null;
    });
    setIsSaving(false);
    if (!data) {
      setError(NETWORK_ERROR);
    } else if (!data.result) {
      setError(getServerErrorMessage(data.error));
    } else {
      onSuccess(data);
      closeSheet();
    }
  };

  const handleAddWeight = () =>
    save(apiAddWeight(String(weightInput), user.token ?? ""), (data) => {
      dispatch(addWeight(data.newWeight!));
    });

  const handleSaveTarget = () => {
    const { initialWeight, weight, date } = targetForm;
    if (initialWeight === weight) {
      setError("Choisis un objectif différent de ton poids de départ.");
      return;
    }
    const objectif = initialWeight < weight ? "Gain" : "Loss";
    save(
      apiWeightTarget(String(weight), user.token ?? "", date, objectif, String(initialWeight)),
      (data) => {
        const now = new Date().toISOString();
        dispatch(updateTarget({ ...data.weightTarget!, startDate: now }));
        dispatch(addWeight({ weight: initialWeight, date: now }));
      },
    );
  };

  return {
    weights: user.weight,
    startWeight,
    currentWeight,
    targetWeight,
    targetDate: user.target.date,
    progressValue,
    progressPercent,
    showConfetti,
    openSheet,
    openWeightSheet,
    openTargetSheet,
    closeSheet,
    weightInput,
    setWeightInput,
    targetForm,
    changeTargetForm,
    error,
    isSaving,
    handleAddWeight,
    handleSaveTarget,
  };
}
