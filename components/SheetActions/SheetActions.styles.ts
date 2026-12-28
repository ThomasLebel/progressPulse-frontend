import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  cancel: {
    flex: 1,
    minWidth: 128,
    paddingHorizontal: 0,
  },
  /** Petit écran : la place va au texte de l'action principale. */
  cancelNarrow: {
    width: 76,
    paddingHorizontal: 0,
  },
  submit: {
    flex: 2,
  },
  submitNarrow: {
    flex: 1,
    gap: 6,
    paddingLeft: 14,
    paddingRight: 6,
  },
});
