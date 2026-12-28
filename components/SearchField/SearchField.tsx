import { TextInput, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./SearchField.styles";

interface SearchFieldProps {
  /** Sert aussi de libellé : « Rechercher un exercice ». */
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchField({ placeholder, value, onChangeText }: SearchFieldProps) {
  return (
    <View style={styles.container}>
      <Icon name="recherche" size={18} color={COLORS.textMuted} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        selectionColor={COLORS.accent}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        accessibilityLabel={placeholder}
      />
    </View>
  );
}
