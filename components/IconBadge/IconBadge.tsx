import { View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon, { IconName } from "../Icon";
import { styles } from "./IconBadge.styles";

interface IconBadgeProps {
  icon: IconName;
  iconSize?: number;
  /** Diamètre du rond. */
  size?: number;
}

/** Icône verte dans un rond vert pâle. */
export default function IconBadge({ icon, iconSize = 21, size = 52 }: IconBadgeProps) {
  return (
    <View style={[styles.badge, { width: size, height: size }]}>
      <Icon name={icon} size={iconSize} color={COLORS.accent} />
    </View>
  );
}
