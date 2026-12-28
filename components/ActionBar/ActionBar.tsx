import { RefObject } from "react";
import { HostInstance, TouchableOpacity, useWindowDimensions, View } from "react-native";
import Button, { ButtonProps } from "../Button";
import GlassBar from "../GlassBar";
import Icon from "../Icon";
import { styles } from "./ActionBar.styles";

type PrimaryAction = Pick<
  Extract<ButtonProps, { variant: "primary" }>,
  "label" | "icon" | "onPress" | "isDisabled" | "accessibilityLabel"
>;

interface ActionBarProps {
  blurTarget: RefObject<HostInstance | null>;
  onBack: () => void;
  /** Sans action, la barre se réduit à une pilule « Retour ». */
  action?: PrimaryAction;
  /** Troisième action : Retour se détache alors dans un rond. */
  onAdd?: () => void;
}

/** Barre du bas des écrans sans onglets. À poser dans `BottomBarLayout`. */
export default function ActionBar({ blurTarget, onBack, action, onAdd }: ActionBarProps) {
  const isNarrow = useWindowDimensions().width < 360;
  const back = <Button variant="plain" size="bar" icon="retour" label="Retour" onPress={onBack} />;

  if (!action && !onAdd) {
    return (
      <GlassBar blurTarget={blurTarget} style={styles.backOnly}>
        {back}
      </GlassBar>
    );
  }

  const primary = action && (
    <Button variant="primary" size="bar" style={styles.primary} {...action} />
  );

  if (!onAdd) {
    return (
      <GlassBar blurTarget={blurTarget} style={styles.bar}>
        {back}
        {primary}
      </GlassBar>
    );
  }

  return (
    <View style={styles.row}>
      <GlassBar blurTarget={blurTarget} style={styles.round}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.roundButton}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Retour"
        >
          <Icon name="retour" size={16} />
        </TouchableOpacity>
      </GlassBar>
      <GlassBar blurTarget={blurTarget} style={[styles.bar, styles.wide]}>
        {isNarrow && action ? (
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.addNarrow}
            onPress={onAdd}
            accessibilityRole="button"
            accessibilityLabel="Ajouter"
          >
            <Icon name="plus" size={18} />
          </TouchableOpacity>
        ) : (
          <Button variant="plain" size="bar" icon="plus" label="Ajouter" onPress={onAdd} />
        )}
        {primary}
      </GlassBar>
    </View>
  );
}
