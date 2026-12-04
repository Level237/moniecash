import { Award } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Radius, Spacing } from '@/constants/theme';

interface RewardsHeroProps {
  growthPoints: number;
  level: number;
  nextLevelPoints: number;
  unlockedCount: number;
}

/**
 * Hero compact & sans redondance (style RevPoints / Amex) :
 * - Score unique mis en valeur au centre + pilule d'avantages disponibles
 * - Carte givrée épurée sur 2 lignes : progression Niveau N → N+1 + points restants + barre
 */
export function RewardsHero({
  growthPoints,
  level,
  nextLevelPoints,
  unlockedCount,
}: RewardsHeroProps) {
  const remaining = Math.max(0, nextLevelPoints - growthPoints);
  const progressPct = Math.min(100, Math.round((growthPoints / nextLevelPoints) * 100));

  return (
    <View style={styles.container}>
      {/* Barre supérieure */}
      <View style={styles.topRow}>
        <Text style={styles.pageTitle}>Bonus & Cadeaux</Text>
        <View style={styles.levelPill}>
          <Award size={14} color="#FFFFFF" strokeWidth={2.2} />
          <Text style={styles.levelText}>Niveau {level}</Text>
        </View>
      </View>

      {/* Score principal centré (sans longue description redondante) */}
      <View style={styles.scoreBlock}>
        <Text style={styles.scoreLabel}>Points disponibles</Text>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreNumber}>{growthPoints}</Text>
          <Text style={styles.scoreUnit}>pts</Text>
        </View>
      </View>

      {/* Carte givrée compacte : 1 ligne méta + barre de progression */}
      <View style={styles.glassCard}>
        <View style={styles.glassRow}>
          <Text style={styles.glassTitle}>
            Niveau {level} - {level + 1}
          </Text>
          <Text style={styles.glassRemaining}>
            {remaining > 0 ? `${remaining} pts restants` : 'Palier atteint'}
          </Text>
        </View>

        <View style={styles.track}>
          <View style={[styles.fill, { width: `${progressPct}%` }]} />
        </View>

        {unlockedCount > 0 ? (
          <Text style={styles.unlockedHint}>
            {unlockedCount} avantage{unlockedCount > 1 ? 's' : ''} prêt
            {unlockedCount > 1 ? 's' : ''} à activer ci-dessous
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.three,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  levelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  scoreBlock: {
    alignItems: 'center',
    gap: 2,
  },
  scoreLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    fontWeight: '500',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  scoreNumber: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.2,
    fontVariant: ['tabular-nums'],
  },
  scoreUnit: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 18,
    fontWeight: '700',
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
  },
  glassRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  glassTitle: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  glassRemaining: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  track: {
    height: 7,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(15, 23, 42, 0.1)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.full,
    backgroundColor: Brand.primary,
  },
  unlockedHint: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '500',
  },
});
