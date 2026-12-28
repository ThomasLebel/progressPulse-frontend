import { ReactNode } from "react";
import { Image, KeyboardAvoidingView, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SPACING } from "../../../../constants/theme";
import { useIsKeyboardVisible } from "../../../../utils/useIsKeyboardVisible";
import { styles } from "./AuthContent.styles";

interface AuthContentProps {
  illustrationSize: "small" | "medium" | "large";
  /** Espace sous le contenu, quand une barre flotte par-dessus. */
  bottomSpace?: number;
  /** Alerte et bouton, collés en bas de l'écran. */
  footer?: ReactNode;
  children: ReactNode;
}

/** Illustration puis contenu défilant. L'illustration laisse sa place au clavier. */
export default function AuthContent({
  illustrationSize,
  bottomSpace,
  footer,
  children,
}: AuthContentProps) {
  const insets = useSafeAreaInsets();
  const isKeyboardVisible = useIsKeyboardVisible();
  const paddingBottom = bottomSpace ?? Math.max(SPACING.s34, insets.bottom + SPACING.s10);

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + SPACING.s10, paddingBottom },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {!isKeyboardVisible && (
          <Image
            source={require("../../../../assets/illustrations/imageSigninSignup.webp")}
            style={[styles.illustration, styles[illustrationSize]]}
            resizeMode="contain"
            accessible={false}
          />
        )}
        {children}
        {footer && <View style={styles.footer}>{footer}</View>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
