import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

const LOGO_WHITE = require('@assets/logo-white.png');
const LOGO_DARK = require('@assets/logo-dark.png');

type BrandLogoVariant = 'white' | 'dark';
type BrandLogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  style?: StyleProp<ViewStyle>;
}

/**
 * Les logos PNG font 1080x1080 avec le visuel utile centré horizontalement (~873x176).
 * Ce conteneur recadre proprement les marges transparentes haut/bas pour un alignement net.
 */
const SIZE_MAP: Record<BrandLogoSize, { width: number; height: number; imageSize: number }> = {
  sm: { width: 128, height: 30, imageSize: 152 },
  md: { width: 176, height: 42, imageSize: 210 },
  lg: { width: 264, height: 64, imageSize: 316 },
};

export function BrandLogo({ variant = 'white', size = 'md', style }: BrandLogoProps) {
  const { width, height, imageSize } = SIZE_MAP[size];

  return (
    <View style={[styles.frame, { width, height }, style]}>
      <Image
        source={variant === 'white' ? LOGO_WHITE : LOGO_DARK}
        style={{ width: imageSize, height: imageSize }}
        contentFit="contain"
        transition={150}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
