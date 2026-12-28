import { Text, View } from "react-native";
import { IconName } from "../Icon";
import IconBadge from "../IconBadge";
import { styles } from "./EmptyState.styles";

interface EmptyStateProps {
  icon: IconName;
  /** Ce qui manque. */
  title: string;
  /** Quoi faire. */
  text: string;
}

/** L'action se place dessous ou dans la barre du bas, jamais dans les pointillés. */
export default function EmptyState({ icon, title, text }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <IconBadge icon={icon} iconSize={19} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}
