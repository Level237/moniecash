import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { Spacing } from '@/constants/theme';
import { OnboardingPagination } from './onboarding-pagination';

interface OnboardingFooterProps {
  slideCount: number;
  width: number;
  bottomInset: number;
  scrollX: SharedValue<number>;
  isLast: boolean;
  onNext: () => void;
}

export function OnboardingFooter({
  slideCount,
  width,
  bottomInset,
  scrollX,
  isLast,
  onNext,
}: OnboardingFooterProps) {
  return (
    <View style={[styles.footer, { bottom: Math.max(bottomInset, 16) + 12 }]}>
      <OnboardingPagination count={slideCount} width={width} scrollX={scrollX} />

      <Pressable
        onPress={onNext}
        hitSlop={14}
        style={({ pressed }) => [
          styles.ctaBtn,
          { opacity: pressed ? 0.72 : 1 },
        ]}>
        <Text style={styles.ctaText}>{isLast ? 'Commencer' : 'Suivant'}</Text>
        <Text style={styles.ctaArrow}>↗</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingLeft: 12,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  ctaArrow: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },
});
