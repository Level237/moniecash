import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';

interface BackButtonProps {
  onPress: () => void;
  color?: string;
}

/**
 * Bouton retour aux normes tactiles (44x44) avec chevron géométrique pur,
 * parfaitement centré sur iOS, Android et Web (sans décalage de police Unicode).
 */
export function BackButton({ onPress, color = '#0F172A' }: BackButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Retour"
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? '#E2E8F0' : '#F8FAFC' },
      ]}>
      <View
        style={[
          styles.chevron,
          { borderLeftColor: color, borderBottomColor: color },
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2.2,
    borderBottomWidth: 2.2,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }, { translateX: 2 }],
  },
});
