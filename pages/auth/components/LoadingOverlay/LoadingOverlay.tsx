import { View } from "react-native";
import Loader from "../../../../components/Loader";
import { styles } from "./LoadingOverlay.styles";

/** Recouvre l'écran pendant une requête, pour ne pas l'envoyer deux fois. */
export default function LoadingOverlay() {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Chargement en cours"
      accessibilityViewIsModal
    >
      <Loader />
    </View>
  );
}
