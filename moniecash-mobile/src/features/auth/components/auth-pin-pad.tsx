import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Brand, Radius } from '@/constants/theme';

interface AuthPinPadProps {
  value: string;
  length?: number;
  error?: string;
  shakeTrigger?: number;
  leftActionLabel?: string;
  onLeftAction?: () => void;
  onChange: (next: string) => void;
}

const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['LEFT', '0', 'BACKSPACE'],
] as const;

export function AuthPinPad({
  value,
  length = 4,
  error,
  shakeTrigger = 0,
  leftActionLabel,
  onLeftAction,
  onChange,
}: AuthPinPadProps) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (shakeTrigger > 0) {
      translateX.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-8, { duration: 50 }),
        withTiming(8, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }
  }, [shakeTrigger, translateX]);

  const boxesAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handleDigit = (digit: string) => {
    if (value.length < length) {
      onChange(value + digit);
    }
  };

  const handleBackspace = () => {
    if (value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <View style={styles.container}>
      {/* 4 cases PIN bancaires modernes */}
      <View style={styles.pinSection}>
        <Animated.View style={[styles.boxesRow, boxesAnimatedStyle]}>
          {Array.from({ length }).map((_, idx) => {
            const filled = idx < value.length;
            const isCurrent = idx === value.length;
            const borderColor = error
              ? Brand.danger
              : isCurrent
                ? Brand.primary
                : filled
                  ? '#CBD5E1'
                  : '#E2E8F0';

            return (
              <View
                key={idx}
                style={[
                  styles.pinBox,
                  {
                    borderColor,
                    backgroundColor: isCurrent ? '#FFFFFF' : '#F8FAFC',
                  },
                ]}>
                {filled ? (
                  <View
                    style={[
                      styles.filledDot,
                      {
                        backgroundColor: error ? Brand.danger : Brand.primary,
                      },
                    ]}
                  />
                ) : isCurrent ? (
                  <View style={styles.cursorBar} />
                ) : null}
              </View>
            );
          })}
        </Animated.View>

        <View style={styles.errorSlot}>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
      </View>

      {/* Clavier numérique pleine largeur optimisé pour le pouce */}
      <View style={styles.keypad}>
        {ROWS.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.keyRow}>
            {row.map((cell) => {
              if (cell === 'LEFT') {
                if (!leftActionLabel || !onLeftAction) {
                  return <View key={cell} style={styles.keyCell} />;
                }
                return (
                  <Pressable
                    key={cell}
                    onPress={onLeftAction}
                    style={({ pressed }) => [
                      styles.keyCell,
                      { opacity: pressed ? 0.6 : 1 },
                    ]}>
                    <Text style={styles.leftActionText}>{leftActionLabel}</Text>
                  </Pressable>
                );
              }

              if (cell === 'BACKSPACE') {
                const disabled = value.length === 0;
                return (
                  <Pressable
                    key={cell}
                    disabled={disabled}
                    onPress={handleBackspace}
                    accessibilityLabel="Effacer"
                    style={({ pressed }) => [
                      styles.keyCell,
                      {
                        backgroundColor: pressed ? '#F1F5F9' : 'transparent',
                        opacity: disabled ? 0.3 : 1,
                      },
                    ]}>
                    <View style={styles.backspaceIcon}>
                      <View style={styles.backspaceTip} />
                      <View style={styles.backspaceBody}>
                        <Text style={styles.backspaceX}>×</Text>
                      </View>
                    </View>
                  </Pressable>
                );
              }

              return (
                <Pressable
                  key={cell}
                  onPress={() => handleDigit(cell)}
                  style={({ pressed }) => [
                    styles.keyCell,
                    {
                      backgroundColor: pressed ? '#EEF2FF' : '#F8FAFC',
                    },
                  ]}>
                  <Text style={styles.digitText}>{cell}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    width: '100%',
  },
  pinSection: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingVertical: 16,
  },
  boxesRow: {
    flexDirection: 'row',
    gap: 14,
  },
  pinBox: {
    width: 58,
    height: 62,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledDot: {
    width: 14,
    height: 14,
    borderRadius: Radius.full,
  },
  cursorBar: {
    width: 2,
    height: 22,
    borderRadius: 1,
    backgroundColor: Brand.primary,
  },
  errorSlot: {
    minHeight: 20,
    justifyContent: 'center',
  },
  errorText: {
    color: Brand.danger,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  keypad: {
    width: '100%',
    gap: 10,
  },
  keyRow: {
    flexDirection: 'row',
    gap: 10,
  },
  keyCell: {
    flex: 1,
    height: 58,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitText: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  leftActionText: {
    color: Brand.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  backspaceIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backspaceTip: {
    width: 0,
    height: 0,
    borderTopWidth: 11,
    borderBottomWidth: 11,
    borderRightWidth: 9,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#334155',
  },
  backspaceBody: {
    width: 22,
    height: 22,
    backgroundColor: '#334155',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backspaceX: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 16,
  },
});
