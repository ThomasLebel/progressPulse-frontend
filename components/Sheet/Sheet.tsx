import { ReactNode, useState } from "react";
import { Animated, KeyboardAvoidingView, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SPACING } from "../../constants/theme";
import { styles } from "./Sheet.styles";
import { useSheetMotion } from "./useSheetMotion";

export interface SheetProps {
  isOpen: boolean;
  /** Voile touché, popup tirée vers le bas ou bouton retour d'Android. */
  onClose: () => void;
  /** À couper pendant un enregistrement. */
  isDismissable?: boolean;
  title: string;
  text?: string;
  /** Image à gauche du titre. */
  leading?: ReactNode;
  /** Contenu, qui défile seulement s'il ne tient pas à l'écran. */
  children?: ReactNode;
  /** Boutons, toujours visibles sous le contenu. */
  actions?: ReactNode;
}

/**
 * Popup qui monte du bas, seul format de popup de l'app. Le contenu reste affiché pendant
 * la fermeture : ne pas le vider en même temps que `isOpen`.
 */
export default function Sheet({
  isOpen,
  onClose,
  isDismissable = true,
  title,
  text,
  leading,
  children,
  actions,
}: SheetProps) {
  const insets = useSafeAreaInsets();
  const motion = useSheetMotion({ isOpen, isDismissable, onClose });
  const [contentHeight, setContentHeight] = useState(0);
  const [visibleHeight, setVisibleHeight] = useState(0);
  // Tirer un contenu qui défile doit le faire défiler, pas fermer la popup.
  const isScrollable = contentHeight > visibleHeight + 1;

  const close = () => {
    if (isDismissable) onClose();
  };

  return (
    <Modal
      visible={motion.isMounted}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={close}
    >
      <KeyboardAvoidingView
        behavior="padding"
        style={[styles.container, { paddingTop: insets.top + SPACING.s22 }]}
      >
        <Animated.View style={[styles.scrim, { opacity: motion.scrimOpacity }]}>
          <Pressable
            style={styles.scrimButton}
            onPress={close}
            accessibilityRole="button"
            accessibilityLabel="Fermer"
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(SPACING.s34, insets.bottom + SPACING.s10) },
            { transform: [{ translateY: motion.translateY }] },
          ]}
          onLayout={motion.onLayout}
          accessibilityViewIsModal
          role="dialog"
          aria-label={title}
        >
          <View {...motion.panHandlers} style={styles.header}>
            <View style={styles.grip} />
            <View style={styles.headerRow}>
              {leading}
              <View style={styles.headerTexts}>
                <Text style={styles.title} accessibilityRole="header">
                  {title}
                </Text>
                {!!text && <Text style={styles.text}>{text}</Text>}
              </View>
            </View>
          </View>

          {/*
            Le clavier réduit la place, donc retire les gestes. Sans `collapsable={false}`, cette
            vue disparaîtrait alors côté natif : le champ serait recréé et le clavier se fermerait.
          */}
          <View
            collapsable={false}
            {...(!isScrollable && motion.panHandlers)}
            style={styles.body}
          >
            {children && (
              <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.content}
                scrollEnabled={isScrollable}
                bounces={false}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={(_, height) => setContentHeight(height)}
                onLayout={(event) => setVisibleHeight(event.nativeEvent.layout.height)}
              >
                {children}
              </ScrollView>
            )}
            {actions && <View style={styles.actions}>{actions}</View>}
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
