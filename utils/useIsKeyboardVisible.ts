import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

export function useIsKeyboardVisible(): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Android n'envoie que les événements « did ».
    const isIos = Platform.OS === "ios";
    const show = Keyboard.addListener(isIos ? "keyboardWillShow" : "keyboardDidShow", () =>
      setIsVisible(true),
    );
    const hide = Keyboard.addListener(isIos ? "keyboardWillHide" : "keyboardDidHide", () =>
      setIsVisible(false),
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return isVisible;
}
