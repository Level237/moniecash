import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import type { GrowthIndicator } from '@/store/moniecash-context';

interface GrowthIndicatorsProps {
  indicators: GrowthIndicator[];
}

export function GrowthIndicators({ indicators }: GrowthIndicatorsProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Critères de croissance</Text>
        <Text style={styles.subtitle}>
          Calculés automatiquement à partir de votre activité quotidienne.
        </Text>
      </View>

      <View style={styles.list}>
        {indicators.map((ind) => (
          <View key={ind.id} style={styles.row}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>{ind.label}</Text>
              <Text style={styles.score}>{ind.score}%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${ind.score}%` }]} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    padding: 16,
    gap: 14,
  },
  header: {
    gap: 3,
  },
  title: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 12.5,
    lineHeight: 18,
  },
  list: {
    gap: 12,
  },
  row: {
    gap: 6,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '500',
  },
  score: {
    color: '#0F172A',
    fontSize: 12.5,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  track: {
    height: 5,
    borderRadius: Radius.full,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.full,
    backgroundColor: Brand.primary,
  },
});
