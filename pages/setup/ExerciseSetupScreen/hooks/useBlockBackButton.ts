import { useEffect } from "react";
import { BackHandler, Keyboard } from "react-native";

/** Empêche d'agir sur l'écran du dessous : bouton retour Android et clavier resté ouvert. */
export function useBlockBackButton() {
  useEffect(() => {
    Keyboard.dismiss();
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => true,
    );
    return () => subscription.remove();
  }, []);
}
