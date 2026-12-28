import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SIZES, SPACING } from "../../constants/theme";

/** Distance entre le bas de l'écran et une barre flottante. */
export function useBottomBarOffset(): number {
  return useSafeAreaInsets().bottom + SPACING.s26;
}

/** Espace à laisser sous un contenu qui défile derrière la barre d'onglets ou d'actions. */
export function useBottomBarSpace(): number {
  return useBottomBarOffset() + SIZES.bar + SPACING.s14;
}
