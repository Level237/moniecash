import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { BrandLogo } from '@/components/ui';
import { Brand } from '@/constants/theme';

interface SplashOverlayProps {
  durationMs?: number;
}

export function SplashOverlay({ durationMs = 1100 }: SplashOverlayProps) {
  const [visible, setVisible] = useState(true);
  const opacity = useSharedValue(1);
  const logoScale = useSharedValue(0.94);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});

    logoScale.value = withTiming(1, {
      duration: 450,
      easing: Easing.out(Easing.cubic),
    });

    opacity.value = withDelay(
      durationMs,
      withTiming(0, {
        duration: 380,
        easing: Easing.inOut(Easing.ease),
      })
    );

    const timer = setTimeout(() => {
      setVisible(false);
    }, durationMs + 420);

    return () => clearTimeout(timer);
  }, [durationMs, logoScale, opacity]);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.overlay, containerAnimatedStyle]}>
      <Animated.View style={logoAnimatedStyle}>
        <BrandLogo variant="white" size="lg" />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
});
