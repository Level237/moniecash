import { ChevronRight } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  valueTone?: 'default' | 'primary' | 'growth';
  destructive?: boolean;
  showDivider?: boolean;
  onPress: () => void;
}

export function SettingsRow({
  icon,
  label,
  value,
  valueTone = 'default',
  destructive = false,
  showDivider = true,
  onPress,
}: SettingsRowProps) {
  const valueColor =
    valueTone === 'primary'
      ? Brand.primary
      : valueTone === 'growth'
        ? Brand.growth
        : '#64748B';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        showDivider && styles.divider,
        { opacity: pressed ? 0.65 : 1 },
      ]}>
      <View style={styles.iconSlot}>{icon}</View>

      <Text
        numberOfLines={1}
        style={[styles.label, destructive && styles.labelDestructive]}>
        {label}
      </Text>

      <View style={styles.right}>
        {value ? (
          <Text numberOfLines={1} style={[styles.value, { color: valueColor }]}>
            {value}
          </Text>
        ) : null}
        {!destructive ? (
          <ChevronRight size={17} color="#CBD5E1" strokeWidth={2.1} />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconSlot: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
  },
  labelDestructive: {
    color: Brand.danger,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  value: {
    fontSize: 13.5,
    fontWeight: '600',
  },
});
