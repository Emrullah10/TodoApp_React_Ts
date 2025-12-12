import React from 'react';
import { TextInput as RNTextInput, StyleSheet, Text, TextInputProps, View } from 'react-native';
import { theme } from '../theme/Theme';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

export const TextInput: React.FC<Props> = ({ label, error, style, ...props }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <RNTextInput
        style={[
          styles.input,
          error ? styles.errorBorder : undefined,
          style,
        ]}
        placeholderTextColor={theme.colors.textSecondary}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.m,
  },
  label: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.caption,
    marginBottom: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    fontSize: theme.typography.sizes.body,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  errorBorder: {
    borderColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.sizes.caption,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
});
