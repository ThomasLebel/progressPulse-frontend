import { FontAwesome6 } from "@expo/vector-icons";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "../../constants/theme";
import { ICON_SHAPES } from "./iconShapes";

/** Logos de séance absents de la maquette, gardés depuis FontAwesome6. */
type FontIconName =
  | "heart-circle-bolt"
  | "explosion"
  | "weight-hanging"
  | "trophy"
  | "medal"
  | "crown"
  | "star"
  | "shield"
  | "stopwatch"
  | "hand-fist"
  | "crosshairs"
  | "bolt-lightning"
  | "brain"
  | "gem"
  | "flask"
  | "skull";

type ShapeIconName = keyof typeof ICON_SHAPES;

export type IconName = ShapeIconName | FontIconName;

interface IconProps {
  name: IconName;
  /** Même échelle que FontAwesome : la largeur réelle dépend de l'icône. */
  size?: number;
  color?: string;
}

function isShapeIcon(name: IconName): name is ShapeIconName {
  return name in ICON_SHAPES;
}

/** Icône décorative : le libellé d'accessibilité se met sur le bouton qui la contient. */
export default function Icon({ name, size = 20, color = COLORS.text }: IconProps) {
  if (!isShapeIcon(name)) {
    return (
      <View aria-hidden>
        <FontAwesome6 name={name} size={size} color={color} solid />
      </View>
    );
  }

  const { width, height, em, isStroke, path } = ICON_SHAPES[name];
  const scale = size / em;

  return (
    <View aria-hidden>
      <Svg
        width={width * scale}
        height={height * scale}
        viewBox={`0 0 ${width} ${height}`}
      >
        {isStroke ? (
          <Path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <Path d={path} fill={color} />
        )}
      </Svg>
    </View>
  );
}
