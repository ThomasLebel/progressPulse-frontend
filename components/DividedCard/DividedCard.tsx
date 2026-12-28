import { Children, ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import Card from "../Card";
import { styles } from "./DividedCard.styles";

interface DividedCardProps {
  style?: StyleProp<ViewStyle>;
  accessibilityRole?: "radiogroup";
  accessibilityLabel?: string;
  /** Une ligne par enfant direct. */
  children: ReactNode;
}

/** Carte de lignes séparées par un trait. */
export default function DividedCard({ style, children, ...accessibility }: DividedCardProps) {
  return (
    <Card style={style}>
      <View {...accessibility}>
        {Children.toArray(children).map((child, index) => (
          <View key={index} style={index > 0 && styles.divider}>
            {child}
          </View>
        ))}
      </View>
    </Card>
  );
}
