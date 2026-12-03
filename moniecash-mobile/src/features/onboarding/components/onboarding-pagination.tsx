import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { Radius } from '@/constants/theme';

interface StepDotProps {
  index: number;
  width: number;
  scrollX: SharedValue<number>;
}

/**
 * Indicateur fidèle à la maquette : points blancs + trait fin horizontal relié
 * au point actif (●  ● ───●).
 */
function StepDot({ index, width, scrollX }: StepDotProps) {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

  const lineStyle = useAnimatedStyle(() => {
    const lineWidth = interpolate(
      scrollX.value,
      inputRange,
      [0, 26, 0],
      Extrapolation.CLAMP
    );
    const marginRight = interpolate(
      scrollX.value,
      inputRange,
      [0, 2, 0],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0, 0.9, 0],
      Extrapolation.CLAMP
    );
    return { width: lineWidth, marginRight, opacity };
  });

  const dotStyle = useAnimatedStyle(() => {
    const size = interpolate(
      scrollX.value,
      inputRange,
      [9, 13, 9],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.65, 1, 0.65],
      Extrapolation.CLAMP
    );
    return {
      width: size,
      height: size,
      borderRadius: size / 2,
      opacity,
    };
  });

  return (
    <View style={styles.stepItem}>
      {index > 0 ? <Animated.View style={[styles.connectorLine, lineStyle]} /> : null}
      <Animated.View style={[styles.dot, dotStyle]} />
      {index === 0 ? <Animated.View style={[styles.connectorLine, lineStyle]} /> : null}
    </View>
  );
}

interface OnboardingPaginationProps {
  count: number;
  width: number;
  scrollX: SharedValue<number>;
}

export function OnboardingPagination({
  count,
  width,
  scrollX,
}: OnboardingPaginationProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, idx) => (
        <StepDot key={idx} index={idx} width={width} scrollX={scrollX} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectorLine: {
    height: 1.5,
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
  },
  dot: {
    backgroundColor: '#FFFFFF',
  },
});
