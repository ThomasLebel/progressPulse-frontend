import { Text, View } from "react-native";
import Button from "../../../../components/Button";
import { styles } from "./AuthSwitchLink.styles";

interface AuthSwitchLinkProps {
  question: string;
  label: string;
  onPress: () => void;
}

/** Passage entre la connexion et l'inscription. */
export default function AuthSwitchLink({ question, label, onPress }: AuthSwitchLinkProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      <Button variant="link" label={label} onPress={onPress} />
    </View>
  );
}
