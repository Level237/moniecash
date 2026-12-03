import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { BrandLogo } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';

interface OnboardingHeaderProps {
  scrollX: SharedValue<number>;
  slideCount: number;
  width: number;
  topInset: number;
  headerTone: 'light' | 'dark';
  isLast: boolean;
  onSkip: () => void;
}

export function OnboardingHeader({
  scrollX,
  slideCount,
  width,
  topInset,
  headerTone,
  isLast,
  onSkip,
}: OnboardingHeaderProps) {
  const skipAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollX.value,
      [width * (slideCount - 2), width * (slideCount - 1)],
      [1, 0],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  const isDarkTone = headerTone === 'dark';

  return (
    <View style={[styles.header, { top: topInset + 10 }]}>
      <BrandLogo variant={isDarkTone ? 'dark' : 'white'} size="sm" />

      <Animated.View style={skipAnimatedStyle}>
        <View pointerEvents={isLast ? 'none' : 'auto'}>
          <Pressable
            onPress={onSkip}
            hitSlop={10}
            style={({ pressed }) => [
              styles.skipBtn,
              { opacity: pressed ? 0.7 : 1 },
            ]}>
            <Text style={styles.skipText}>Passer</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
  },
  skipBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
