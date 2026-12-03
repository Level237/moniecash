import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface PinPadProps {
  value: string;
  length?: number;
  onChange: (next: string) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

export function PinPad({ value, length = 4, onChange }: PinPadProps) {
  const theme = useTheme();

  const handlePress = (key: string) => {
    if (!key) return;
    if (key === '⌫') {
      onChange(value.slice(0, -1));
      return;
    }
    if (value.length < length) {
      onChange(value + key);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.dotsRow}>
        {Array.from({ length }).map((_, idx) => {
          const filled = idx < value.length;
          return (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor: filled ? theme.primary : 'transparent',
                  borderColor: filled ? theme.primary : theme.border,
                },
              ]}
            />
          );
        })}
      </View>

      <View style={styles.grid}>
        {KEYS.map((key, idx) => (
          <Pressable
            key={idx}
            disabled={!key}
            onPress={() => handlePress(key)}
            style={({ pressed }) => [
              styles.key,
              {
                backgroundColor: key
                  ? pressed
                    ? theme.backgroundSelected
                    : theme.surface
                  : 'transparent',
                borderColor: key ? theme.border : 'transparent',
              },
            ]}>
            <Text style={[styles.keyText, { color: theme.text }]}>{key}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 28,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 18,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: Radius.full,
    borderWidth: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 264,
    gap: 16,
    justifyContent: 'center',
  },
  key: {
    width: 76,
    height: 60,
    borderRadius: Radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 24,
    fontWeight: '700',
  },
});
