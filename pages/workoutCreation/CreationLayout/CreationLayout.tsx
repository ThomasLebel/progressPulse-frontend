import { ComponentProps, ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import { styles } from "./CreationLayout.styles";

interface CreationLayoutProps {
  title: string;
  subtitle: string;
  /** Titre plus petit et centré, pour le récapitulatif. */
  isCentered?: boolean;
  onBack: () => void;
  action?: ComponentProps<typeof ActionBar>["action"];
  children: ReactNode;
}

/** Titre, contenu qui défile et barre du bas : la mise en page des écrans de création. */
export default function CreationLayout({
  title,
  subtitle,
  isCentered,
  onBack,
  action,
  children,
}: CreationLayoutProps) {
  const { top } = useSafeAreaInsets();
  const paddingBottom = useBottomBarSpace();

  return (
    <BottomBarLayout
      renderBar={(blurTarget) => (
        <ActionBar blurTarget={blurTarget} onBack={onBack} action={action} />
      )}
    >
      <ScrollView
        style={{ marginTop: top }}
        contentContainerStyle={[
          styles.content,
          isCentered && styles.contentCentered,
          { paddingBottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, isCentered && styles.headerCentered]}>
          <Text
            style={[styles.title, isCentered && styles.titleCentered]}
            accessibilityRole="header"
          >
            {title}
          </Text>
          <Text style={[styles.subtitle, isCentered && styles.subtitleCentered]}>{subtitle}</Text>
        </View>
        {children}
      </ScrollView>
    </BottomBarLayout>
  );
}
