import { Image } from 'expo-image';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { Spacing } from '@/constants/theme';
import type { OnboardingSlideItem } from '../types/onboarding.types';
import { OnboardingVisual } from './onboarding-visual';

interface OnboardingSlideProps {
  item: OnboardingSlideItem;
  index: number;
  width: number;
  height: number;
  bottomInset: number;
  topInset: number;
  scrollX: SharedValue<number>;
}

/**
 * Construit un dégradé CSS natif RN 0.88 à courbe d'accélération douce (eased scrim) :
 * - Aucun trait de coupure visible au démarrage (0% → 44% totalement transparent)
 * - Transparence maîtrisée dans la zone texte pour laisser respirer la photo et l'arc
 * - Plafond léger tout en bas (~0.70–0.72), jamais opaque/lourd.
 */
function buildEasedScrimGradient(
  [r, g, b]: readonly [number, number, number],
  maxOpacity = 0.86
): string {
  const stops: readonly [number, number][] = [
    [0, 0],
    [40, 0],
    [52, 0.12],
    [64, 0.34],
    [76, 0.62],
    [88, 0.86],
    [100, 1],
  ];

  const colorStops = stops
    .map(([pos, factor]) => {
      const alpha = +(factor * maxOpacity).toFixed(3);
      return `rgba(${r}, ${g}, ${b}, ${alpha}) ${pos}%`;
    })
    .join(', ');

  return `linear-gradient(180deg, ${colorStops})`;
}

export function OnboardingSlide({
  item,
  index,
  width,
  height,
  bottomInset,
  topInset,
  scrollX,
}: OnboardingSlideProps) {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
  const isImageLayered = Boolean(item.backgroundImage || item.foregroundImage);

  const scrimGradient = useMemo(
    () => buildEasedScrimGradient(item.scrimRgb, item.scrimMaxOpacity ?? 0.72),
    [item.scrimRgb, item.scrimMaxOpacity]
  );

  const foregroundStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.94, 1, 0.94],
      Extrapolation.CLAMP
    );
    const translateX = interpolate(
      scrollX.value,
      inputRange,
      [28, 0, -28],
      Extrapolation.CLAMP
    );
    return { transform: [{ scale }, { translateX }] };
  });

  const visualStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.9, 1, 0.9],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.35, 1, 0.35],
      Extrapolation.CLAMP
    );
    return { opacity, transform: [{ scale }] };
  });

  const textStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.15, 1, 0.15],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [18, 0, 18],
      Extrapolation.CLAMP
    );
    return { opacity, transform: [{ translateY }] };
  });

  return (
    <View style={[styles.slide, { width, height }]}>
      {isImageLayered ? (
        <>
          {/* Couche 1 : Background plein écran */}
          {item.backgroundImage ? (
            <Image
              source={item.backgroundImage}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              transition={200}
            />
          ) : null}

          {/* Couche 2 : Sujet PNG en superposition */}
          {item.foregroundImage ? (
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                item.foregroundLayout === 'center-contain'
                  ? [
                      styles.foregroundCenterLayer,
                      {
                        paddingTop: topInset + 56,
                        paddingBottom: bottomInset + 196,
                      },
                    ]
                  : styles.foregroundLayer,
                foregroundStyle,
              ]}>
              <Image
                source={item.foregroundImage}
                style={[
                  item.foregroundLayout === 'center-contain'
                    ? styles.foregroundContainImage
                    : styles.foregroundImage,
                  item.foregroundOffsetY
                    ? { transform: [{ translateY: item.foregroundOffsetY }] }
                    : null,
                ]}
                contentFit={
                  item.foregroundLayout === 'center-contain' ? 'contain' : 'cover'
                }
                contentPosition={
                  item.foregroundLayout === 'center-contain'
                    ? 'center'
                    : 'bottom center'
                }
                transition={250}
              />
            </Animated.View>
          ) : null}

          {/* Couche 3 : Voile dégradé natif GPU à courbe douce */}
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundImage: scrimGradient },
            ]}
          />
        </>
      ) : (
        <Animated.View
          style={[
            styles.visualContainer,
            { paddingTop: topInset + 72 },
            visualStyle,
          ]}>
          {item.visual ? <OnboardingVisual type={item.visual} /> : null}
        </Animated.View>
      )}

      {/* Couche 4 : Titre & description centrés au-dessus du footer */}
      <Animated.View
        style={[
          styles.copyContainer,
          { paddingBottom: bottomInset + 96 },
          textStyle,
        ]}>
        {item.eyebrow ? (
          <Text style={[styles.eyebrow, { color: item.accentColor }]}>
            {item.eyebrow}
          </Text>
        ) : null}
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    position: 'relative',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  foregroundLayer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  foregroundCenterLayer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
  },
  foregroundImage: {
    width: '100%',
    height: '96%',
  },
  foregroundContainImage: {
    width: '100%',
    height: '100%',
  },
  visualContainer: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    alignItems: 'center',
  },
  copyContainer: {
    paddingHorizontal: Spacing.four,
    alignItems: 'flex-start',
    gap: 10,
    zIndex: 2,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    textAlign: 'left',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 38,
    letterSpacing: -0.6,
    textAlign: 'left',
    maxWidth: 320,
    textShadowColor: 'rgba(0, 0, 0, 0.22)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  description: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 15,
    lineHeight: 22.5,
    textAlign: 'left',
    maxWidth: 310,
    textShadowColor: 'rgba(0, 0, 0, 0.16)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
});
