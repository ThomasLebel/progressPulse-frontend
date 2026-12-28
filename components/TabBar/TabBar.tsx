import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { RefObject } from "react";
import { HostInstance, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../constants/theme";
import { TabParamList } from "../../models/navigation";
import { useIsKeyboardVisible } from "../../utils/useIsKeyboardVisible";
import { useBottomBarOffset } from "../BottomBarLayout";
import GlassBar from "../GlassBar";
import Icon, { IconName } from "../Icon";
import { styles } from "./TabBar.styles";

const TABS: Record<keyof TabParamList, { label: string; icon: IconName }> = {
  Weight: { label: "Poids", icon: "poids" },
  ProgressStats: { label: "Stats", icon: "stats" },
  Home: { label: "Accueil", icon: "accueil" },
  Settings: { label: "Réglages", icon: "reglages" },
};

interface TabBarProps extends BottomTabBarProps {
  /** Vue de l'onglet affiché, à flouter derrière la barre. */
  blurTarget: RefObject<HostInstance | null>;
  onQuit: () => void;
}

export default function TabBar({ state, navigation, blurTarget, onQuit }: TabBarProps) {
  const bottom = useBottomBarOffset();
  const isKeyboardVisible = useIsKeyboardVisible();

  if (isKeyboardVisible) return null;

  function openTab(key: string, name: string, isActive: boolean) {
    const event = navigation.emit({ type: "tabPress", target: key, canPreventDefault: true });
    if (!isActive && !event.defaultPrevented) navigation.navigate(name);
  }

  return (
    <View style={[styles.position, { bottom }]} pointerEvents="box-none">
      <GlassBar blurTarget={blurTarget} style={styles.bar} accessibilityRole="tablist">
        {state.routes.map(({ key, name }, index) => (
          <TabItem
            key={key}
            {...TABS[name as keyof TabParamList]}
            isActive={index === state.index}
            onPress={() => openTab(key, name, index === state.index)}
          />
        ))}
        <TabItem label="Quitter" icon="quitter" onPress={onQuit} />
      </GlassBar>
    </View>
  );
}

interface TabItemProps {
  label: string;
  icon: IconName;
  /** Absent pour « Quitter », qui n'est pas un onglet. */
  isActive?: boolean;
  onPress: () => void;
}

function TabItem({ label, icon, isActive, onPress }: TabItemProps) {
  const isTab = isActive !== undefined;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.item}
      onPress={onPress}
      accessibilityRole={isTab ? "tab" : "button"}
      accessibilityLabel={label}
      accessibilityState={isTab ? { selected: isActive } : undefined}
    >
      <Icon name={icon} size={17} color={isActive ? COLORS.accent : COLORS.textMuted} />
      <Text
        style={[styles.label, isActive && styles.labelActive]}
        numberOfLines={1}
        maxFontSizeMultiplier={1.1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
