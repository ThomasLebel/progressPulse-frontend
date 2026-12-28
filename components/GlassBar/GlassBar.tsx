import { BlurView } from "expo-blur";
import { ReactNode, RefObject } from "react";
import { HostInstance, Platform, StyleProp, View, ViewStyle } from "react-native";
import { styles } from "./GlassBar.styles";

/** Le flou natif d'Android demande Android 12. Avant, le fond est plus dense. */
const CAN_BLUR = Platform.OS !== "android" || Number(Platform.Version) >= 31;

interface GlassBarProps {
  /** Vue floutée derrière la barre, dans un `BlurTargetView` : obligatoire sur Android. */
  blurTarget: RefObject<HostInstance | null>;
  style?: StyleProp<ViewStyle>;
  accessibilityRole?: "tablist" | "toolbar";
  children: ReactNode;
}

/** Pilule en verre des barres du bas. */
export default function GlassBar({ blurTarget, style, accessibilityRole, children }: GlassBarProps) {
  return (
    <View style={[styles.bar, style]} accessibilityRole={accessibilityRole}>
      {CAN_BLUR ? (
        <BlurView
          style={styles.background}
          tint="dark"
          intensity={25}
          blurTarget={blurTarget}
          blurMethod="dimezisBlurViewSdk31Plus"
        />
      ) : (
        <View style={[styles.background, styles.fallback]} />
      )}
      <View style={[styles.background, styles.surface]} />
      {children}
    </View>
  );
}
