import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type BadgeVariant = 'primary' | 'growth' | 'reward' | 'danger' | 'om' | 'momo' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, variant = 'neutral', style }: BadgeProps) {
  const theme = useTheme();

  const stylesMap: Record<BadgeVariant, { bg: string; color: string }> = {
    primary: { bg: theme.primarySoft, color: theme.primary },
    growth: { bg: theme.growthSoft, color: theme.growth },
    reward: { bg: theme.rewardSoft, color: theme.reward },
    danger: { bg: theme.dangerSoft, color: theme.danger },
    om: { bg: 'rgba(255, 102, 0, 0.14)', color: Brand.orangeMoney },
    momo: { bg: 'rgba(255, 204, 0, 0.25)', color: '#9A7B00' },
    neutral: { bg: theme.backgroundElement, color: theme.textSecondary },
  };

  const { bg, color } = stylesMap[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
  },
});
