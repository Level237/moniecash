import { ChevronRight, Sun } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius } from '@/constants/theme';

interface MonthlyOverviewBannerProps {
  monthLabel: string;
  onPress: () => void;
}

const ORB_GRADIENT = 'linear-gradient(135deg, #93C5FD 0%, #2563EB 65%, #0432F3 100%)';

export function MonthlyOverviewBanner({
  monthLabel,
  onPress,
}: MonthlyOverviewBannerProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.banner,
        { opacity: pressed ? 0.85 : 1 },
      ]}>
      <View style={[styles.orb, { backgroundImage: ORB_GRADIENT }]}>
        <Sun size={18} color="#FFFFFF" strokeWidth={2.2} />
      </View>

      <Text style={styles.text}>
        Consultez votre bilan financier du mois de {monthLabel}
      </Text>

      <ChevronRight size={18} color="#64748B" strokeWidth={2.1} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#EEF2F6',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  orb: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
});
