import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OnboardingFooter } from '../components/onboarding-footer';
import { OnboardingHeader } from '../components/onboarding-header';
import { OnboardingSlide } from '../components/onboarding-slide';
import { ONBOARDING_SLIDES } from '../data/onboarding-slides';
import type { OnboardingSlideItem } from '../types/onboarding.types';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scrollX = useSharedValue(0);
  const flatListRef = useRef<Animated.FlatList<OnboardingSlideItem>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: { index?: number | null }[] }) => {
      if (viewableItems[0]?.index != null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const containerAnimatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      scrollX.value,
      ONBOARDING_SLIDES.map((_, i) => i * width),
      ONBOARDING_SLIDES.map((s) => s.backgroundColor)
    );
    return { backgroundColor };
  });

  const activeSlide = ONBOARDING_SLIDES[currentIndex] ?? ONBOARDING_SLIDES[0];
  const isLast = currentIndex === ONBOARDING_SLIDES.length - 1;

  const handleNext = () => {
    if (currentIndex < ONBOARDING_SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      onComplete();
    }
  };

  return (
    <Animated.View style={[styles.container, containerAnimatedStyle]}>
      <StatusBar style={activeSlide.headerTone === 'dark' ? 'dark' : 'light'} />

      <OnboardingHeader
        scrollX={scrollX}
        slideCount={ONBOARDING_SLIDES.length}
        width={width}
        topInset={insets.top}
        headerTone={activeSlide.headerTone}
        isLast={isLast}
        onSkip={onComplete}
      />

      <Animated.FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <OnboardingSlide
            item={item}
            index={index}
            width={width}
            height={height}
            topInset={insets.top}
            bottomInset={insets.bottom}
            scrollX={scrollX}
          />
        )}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      <OnboardingFooter
        slideCount={ONBOARDING_SLIDES.length}
        width={width}
        bottomInset={insets.bottom}
        scrollX={scrollX}
        isLast={isLast}
        onNext={handleNext}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
