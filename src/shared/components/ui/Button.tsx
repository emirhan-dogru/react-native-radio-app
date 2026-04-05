import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import {useTheme} from '@shared/theme/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const {theme} = useTheme();

  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  const containerStyle: ViewStyle = {
    backgroundColor: isOutline
      ? 'transparent'
      : isPrimary
        ? theme.colors.primary
        : theme.colors.surfaceVariant,
    borderWidth: isOutline ? 1 : 0,
    borderColor: isOutline ? theme.colors.border : undefined,
    opacity: disabled ? 0.5 : 1,
  };

  const labelStyle: TextStyle = {
    color: isOutline
      ? theme.colors.primary
      : isPrimary
        ? '#FFFFFF'
        : theme.colors.text,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.container, containerStyle, style]}
      accessibilityRole="button"
      accessibilityState={{disabled: disabled || loading}}>
      {loading ? (
        <ActivityIndicator color={labelStyle.color} size="small" />
      ) : (
        <Text style={[styles.label, labelStyle, textStyle]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
});
