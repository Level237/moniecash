import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const ACCOUNT_HERO_IMAGE = require('@assets/account.jpeg');

/**
 * Dégradé GPU natif RN 0.88 à courbe douce :
 * fond le bas de account.jpeg dans le blanc pur #FFFFFF sans ligne de séparation.
 */
const HERO_WHITE_FADE =
  'linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 52%, rgba(255, 255, 255, 0.24) 68%, rgba(255, 255, 255, 0.68) 84%, rgba(255, 255, 255, 0.94) 94%, rgba(255, 255, 255, 1) 100%)';

interface AuthHeroProps {
  height: number;
}

export function AuthHero({ height }: AuthHeroProps) {
  return (
    <View style={[styles.container, { height }]}>
      <Image
        source={ACCOUNT_HERO_IMAGE}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="top center"
        transition={250}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundImage: HERO_WHITE_FADE },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
});
