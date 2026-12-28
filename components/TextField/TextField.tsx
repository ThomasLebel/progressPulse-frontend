import { useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { COLORS } from "../../constants/theme";
import Icon from "../Icon";
import { styles } from "./TextField.styles";

interface TextFieldProps extends Omit<TextInputProps, "style" | "placeholderTextColor"> {
  label: string;
  /** Message sous le champ : ce qui ne va pas et quoi faire. */
  error?: string;
}

/** Champ avec son libellé. `multiline` donne une zone de texte. */
export default function TextField({ label, error, multiline, onFocus, onBlur, ...inputProps }: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={error ? `${label}. ${error}` : label}
        {...inputProps}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.multiline,
          isFocused && styles.focused,
          !!error && styles.inputError,
        ]}
        placeholderTextColor={COLORS.textMuted}
        selectionColor={COLORS.accent}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
      />
      {!!error && (
        <View style={styles.errorRow} accessibilityLiveRegion="polite">
          <Icon name="alerte" size={18} color={COLORS.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
}
