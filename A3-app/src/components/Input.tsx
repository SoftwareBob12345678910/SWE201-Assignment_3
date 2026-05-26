import React from 'react';
import { TextInput, StyleSheet, ViewStyle, View, Text } from 'react-native';
import { COLORS } from '../constants/colors';

interface InputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  multiline?: boolean;
  numberOfLines?: number;
  error?: string;
  touched?: boolean;
  style?: ViewStyle;
  editable?: boolean;
}

const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChangeText,
  onBlur,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  error,
  touched,
  style,
  editable = true,
}) => {
  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    input: {
      borderWidth: 1,
      borderColor: touched && error ? COLORS.error : COLORS.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 12,
      fontSize: 16,
      backgroundColor: COLORS.inputBg,
      color: COLORS.textPrimary,
    },
    errorText: {
      color: COLORS.error,
      fontSize: 12,
      marginTop: 4,
    },
  });

  return (
    <View style={[styles.container, style]}>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        style={styles.input}
        placeholderTextColor={COLORS.textLight}
        editable={editable}
      />
      {touched && error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default Input;
