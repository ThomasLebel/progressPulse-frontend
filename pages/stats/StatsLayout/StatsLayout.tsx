import { ReactNode } from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActionBar from "../../../components/ActionBar";
import BottomBarLayout, { useBottomBarSpace } from "../../../components/BottomBarLayout";
import StatsHeader, { StatsHeaderProps } from "./StatsHeader";
import { styles } from "./StatsLayout.styles";

interface StatsLayoutProps extends StatsHeaderProps {
  onBack: () => void;
  children: ReactNode;
}

/** En-tête, contenu qui défile et bouton Retour : la mise en page des écrans de statistiques. */
export default function StatsLayout({ onBack, children, ...header }: StatsLayoutProps) {
  const { top } = useSafeAreaInsets();
  const paddingBottom = useBottomBarSpace();

  return (
    <BottomBarLayout
      renderBar={(blurTarget) => <ActionBar blurTarget={blurTarget} onBack={onBack} />}
    >
      <ScrollView
        style={{ marginTop: top }}
        contentContainerStyle={[styles.content, { paddingBottom }]}
        showsVerticalScrollIndicator={false}
      >
        <StatsHeader {...header} />
        {children}
      </ScrollView>
    </BottomBarLayout>
  );
}
