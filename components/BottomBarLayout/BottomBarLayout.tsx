import { BlurTargetView } from "expo-blur";
import { ReactNode, RefObject, useRef } from "react";
import { HostInstance, View } from "react-native";
import { useIsKeyboardVisible } from "../../utils/useIsKeyboardVisible";
import { styles } from "./BottomBarLayout.styles";
import { useBottomBarOffset } from "./useBottomBarSpace";

interface BottomBarLayoutProps {
  /** Reste fixe au-dessus du contenu. */
  header?: ReactNode;
  /** `ActionBar`, à qui il faut passer la vue à flouter. */
  renderBar: (blurTarget: RefObject<HostInstance | null>) => ReactNode;
  /** Le contenu défilant ajoute `useBottomBarSpace()` en bas, pour ne rien laisser sous la barre. */
  children: ReactNode;
}

/** Écran avec une barre flottante en bas, cachée quand le clavier est ouvert. */
export default function BottomBarLayout({ header, renderBar, children }: BottomBarLayoutProps) {
  const blurTarget = useRef<HostInstance>(null);
  const bottom = useBottomBarOffset();
  const isKeyboardVisible = useIsKeyboardVisible();

  return (
    <View style={styles.container}>
      {header}
      <BlurTargetView ref={blurTarget} style={styles.container}>
        {children}
      </BlurTargetView>
      {!isKeyboardVisible && (
        <View style={[styles.bar, { bottom }]} pointerEvents="box-none">
          {renderBar(blurTarget)}
        </View>
      )}
    </View>
  );
}
