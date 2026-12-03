import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonVariant = 'primary' | 'growth' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
}: ButtonProps) {
  const theme = useTheme();

  const backgroundByVariant: Record<ButtonVariant, string> = {
    primary: theme.primary,
    growth: theme.growth,
    secondary: theme.backgroundElement,
    outline: 'transparent',
    ghost: 'transparent',
  };

  const textByVariant: Record<ButtonVariant, string> = {
    primary: '#FFFFFF',
    growth: '#FFFFFF',
    secondary: theme.text,
    outline: theme.primary,
    ghost: theme.textSecondary,
  };

  const heightBySize: Record<ButtonSize, number> = {
    sm: 40,
    md: 52,
    lg: 58,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: backgroundByVariant[variant],
          height: heightBySize[size],
          borderColor: variant === 'outline' ? theme.primary : 'transparent',
          borderWidth: variant === 'outline' ? 1.5 : 0,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={textByVariant[variant]} />
      ) : (
        <Text
          style={[
            styles.label,
            {
              color: textByVariant[variant],
              fontSize: size === 'sm' ? 14 : 16,
            },
          ]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  label: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
