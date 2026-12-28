import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon, { IconName } from "../Icon";
import { styles } from "./Button.styles";

/** Trois icônes pour une action, et « fermer » pour une action destructive. */
type ChipIcon = "valider" | "plus" | "chevronDroite" | "fermer";

interface CommonProps {
  label: string;
  onPress: () => void;
  /** card : 44 px, dans une carte. bar : 46 px, barre du bas. sheet : 48 px, popup. */
  size?: "card" | "bar" | "sheet";
  isDisabled?: boolean;
  /** Si le texte seul ne suffit pas à comprendre l'action. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

interface PrimaryButtonProps extends CommonProps {
  /** Une seule action principale par écran ou par popup. */
  variant: "primary";
  icon: ChipIcon;
  /** Pastille rouge, seulement dans une popup de confirmation. */
  isDanger?: boolean;
}

interface SimpleButtonProps extends CommonProps {
  variant: "secondary" | "soft" | "plain" | "link";
  icon?: IconName;
  iconColor?: string;
  iconPosition?: "left" | "right";
}

export type ButtonProps = PrimaryButtonProps | SimpleButtonProps;

const CHIP_ICON_SIZES: Record<ChipIcon, number> = {
  valider: 11.5,
  plus: 15,
  chevronDroite: 10.7,
  fermer: 15,
};

/** Tailles de la maquette pour les icônes posées à côté d'un texte. */
const INLINE_ICON_SIZES: Partial<Record<IconName, number>> = {
  retour: 13,
  play: 12,
  serieSuivante: 12,
};
const DEFAULT_INLINE_ICON_SIZE = 18;

export default function Button(props: ButtonProps) {
  const { label, onPress, size = "card", isDisabled, accessibilityLabel, style, variant } = props;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.button,
        styles[size],
        styles[variant],
        size === "bar" && variant === "primary" && styles.primaryInBar,
        size === "bar" && variant === "plain" && styles.plainInBar,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!isDisabled }}
    >
      {props.variant !== "primary" && props.iconPosition !== "right" && <InlineIcon {...props} />}
      <Text
        style={[styles.label, variant === "link" && styles.linkLabel]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.85}
        maxFontSizeMultiplier={1.2}
      >
        {label}
      </Text>
      {props.variant !== "primary" && props.iconPosition === "right" && <InlineIcon {...props} />}
      {props.variant === "primary" && (
        <View style={[styles.chip, props.isDanger && styles.chipDanger]}>
          <Icon name={props.icon} size={CHIP_ICON_SIZES[props.icon]} color={COLORS.onAccent} />
        </View>
      )}
    </TouchableOpacity>
  );
}

function InlineIcon({ icon, iconColor, variant }: SimpleButtonProps) {
  if (!icon) return null;
  const defaultColor = variant === "soft" || variant === "link" ? COLORS.accent : COLORS.text;
  return (
    <Icon
      name={icon}
      size={INLINE_ICON_SIZES[icon] ?? DEFAULT_INLINE_ICON_SIZE}
      color={iconColor ?? defaultColor}
    />
  );
}
