import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { theme } from '../theme/Theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
  style?: ViewStyle;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary', style, disabled }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        style,
        {
          backgroundColor: variant === 'primary' ? theme.colors.primary :
            variant === 'secondary' ? theme.colors.surface : 'transparent',
          opacity: pressed || disabled ? 0.7 : 1,
        },
      ]}
    >
      <Text style={[
        styles.text,
        {
          color: variant === 'primary' ? '#000000' :
            variant === 'secondary' ? theme.colors.primary : theme.colors.textSecondary
        }
      ]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.l,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: theme.typography.sizes.body,
    fontWeight: theme.typography.weights.bold as any,
  },
});
