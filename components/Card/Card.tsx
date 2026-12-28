import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { styles } from "./Card.styles";

interface CardProps {
  /** Contour vert : séance ou exercice en cours. */
  isCurrent?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/** Surface translucide de base. La marge intérieure se choisit à l'usage. */
export default function Card({ isCurrent, style, children }: CardProps) {
  return (
    <View style={[styles.card, isCurrent && styles.current, style]}>
      {children}
    </View>
  );
}
