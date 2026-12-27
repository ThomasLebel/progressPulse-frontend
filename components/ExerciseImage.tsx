import { Image, ImageContentFit, ImageStyle } from "expo-image";
import { useEffect, useState } from "react";
import { AppState, StyleProp } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../reducers/store.types";
import { getExerciseFileUri } from "../services/exerciseCatalog";

const fallbackImage = require("../assets/illustrations/LogoV2.png");

interface ExerciseImageProps {
  exerciseID: string;
  style?: StyleProp<ImageStyle>;
  contentFit?: ImageContentFit;
}

/**
 * Seul point d'accès aux images d'exercice : fichier du téléphone,
 * sinon image en ligne, sinon image de repli.
 */
export default function ExerciseImage({
  exerciseID,
  style,
  contentFit = "cover",
}: ExerciseImageProps) {
  // Des sélecteurs qui retournent une chaîne : la carte n'est re-rendue que si SON image change.
  const fileName = useSelector(
    (state: RootState) =>
      state.exerciseCatalog.value.files[exerciseID]?.fileName,
  );
  const imageUrl = useSelector(
    (state: RootState) =>
      state.exerciseCatalog.value.exercises.find((e) => e._id === exerciseID)
        ?.imageUrl,
  );
  const [failedUris, setFailedUris] = useState<string[]>([]);

  // Une image en échec est retentée quand elle change ou au retour dans l'app,
  // jamais en continu.
  useEffect(() => {
    const retry = () =>
      setFailedUris((previous) => (previous.length > 0 ? [] : previous));
    retry();
    const subscription = AppState.addEventListener("change", (status) => {
      if (status === "active") retry();
    });
    return () => subscription.remove();
  }, [fileName, imageUrl]);

  const fileUri = fileName ? getExerciseFileUri(fileName) : undefined;
  const uri = [fileUri, imageUrl].find(
    (candidate) => candidate && !failedUris.includes(candidate),
  );

  return (
    <Image
      style={style}
      source={uri ? { uri } : fallbackImage}
      placeholder={uri && uri === imageUrl ? fallbackImage : undefined}
      placeholderContentFit={contentFit}
      contentFit={contentFit}
      recyclingKey={exerciseID}
      onError={() => {
        if (uri) setFailedUris((previous) => [...previous, uri]);
      }}
    />
  );
}
