import React, { useEffect } from 'react';
import { type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

interface SkeletonProps {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
  tone?: 'on-blue' | 'on-white';
  style?: StyleProp<ViewStyle>;
}

/**
 * Skeleton animé fluide (Reanimated) pour simuler un chargement backend réaliste.
 */
export function Skeleton({
  width,
  height,
  borderRadius = 10,
  tone = 'on-white',
  style,
}: SkeletonProps) {
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 650, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.32, { duration: 650, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const backgroundColor =
    tone === 'on-blue' ? 'rgba(255, 255, 255, 0.34)' : '#E2E8F0';

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}
