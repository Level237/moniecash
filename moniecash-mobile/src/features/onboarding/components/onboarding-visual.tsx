import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import type { OnboardingVisualKey } from '../types/onboarding.types';

interface OnboardingVisualProps {
  type: OnboardingVisualKey;
}

const MINI_QR_PATTERN = [
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [0, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 1],
  [0, 1, 0, 0, 1, 1, 0, 1, 0],
  [1, 1, 1, 0, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 0, 1, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1],
];

export function OnboardingVisual({ type }: OnboardingVisualProps) {
  if (type === 'qr') {
    return (
      <View style={styles.stage}>
        {/* Carte QR Code Marchand */}
        <View style={styles.qrCard}>
          <View style={styles.qrCardHeader}>
            <Text style={styles.qrCardBrand}>MONIECASH QR</Text>
            <Text style={styles.qrCardShop}>Boutique Bouba</Text>
          </View>

          <View style={styles.qrGrid}>
            {MINI_QR_PATTERN.map((row, r) => (
              <View key={r} style={styles.qrRow}>
                {row.map((cell, c) => (
                  <View
                    key={c}
                    style={[
                      styles.qrCell,
                      { backgroundColor: cell ? '#0F172A' : 'transparent' },
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>

          <View style={styles.operatorRow}>
            <View style={[styles.operatorPill, { backgroundColor: Brand.orangeMoney }]}>
              <Text style={styles.omText}>Orange Money</Text>
            </View>
            <View style={[styles.operatorPill, { backgroundColor: Brand.mtnMomo }]}>
              <Text style={styles.momoText}>MTN MoMo</Text>
            </View>
          </View>
        </View>

        {/* Notification flottante paiement reçu */}
        <View style={styles.floatingToast}>
          <View style={styles.toastDot}>
            <Text style={styles.toastCheck}>✓</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.toastTitle}>Paiement reçu • Orange Money</Text>
            <Text style={styles.toastAmount}>+12 500 FCFA</Text>
          </View>
          <View style={styles.ptsBadge}>
            <Text style={styles.ptsText}>+15 pts</Text>
          </View>
        </View>
      </View>
    );
  }

  if (type === 'activity') {
    const bars = [38, 62, 50, 84, 70, 96, 78];
    const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

    return (
      <View style={styles.stage}>
        <View style={styles.glassCard}>
          <View style={styles.cardTopRow}>
            <View>
              <Text style={styles.glassLabel}>Ventes de la semaine</Text>
              <Text style={styles.glassBigNumber}>184 500 FCFA</Text>
            </View>
            <View style={styles.growthPill}>
              <Text style={styles.growthPillText}>+24%</Text>
            </View>
          </View>

          <View style={styles.chartRow}>
            {bars.map((heightPct, idx) => (
              <View key={idx} style={styles.barCol}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${heightPct}%`,
                        backgroundColor: idx === 5 ? Brand.growth : 'rgba(255,255,255,0.85)',
                      },
                    ]}
                  />
                </View>
                <Text style={styles.dayLabel}>{days[idx]}</Text>
              </View>
            ))}
          </View>

          <View style={styles.miniTxList}>
            <View style={styles.miniTxRow}>
              <View style={[styles.miniDot, { backgroundColor: Brand.orangeMoney }]} />
              <Text style={styles.miniTxName}>Sandrine N.</Text>
              <Text style={styles.miniTxVal}>+12 500 FCFA</Text>
            </View>
            <View style={styles.miniTxRow}>
              <View style={[styles.miniDot, { backgroundColor: Brand.mtnMomo }]} />
              <Text style={styles.miniTxName}>Junior K.</Text>
              <Text style={styles.miniTxVal}>+8 000 FCFA</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.stage}>
      <View style={styles.glassCard}>
        <View style={styles.cardTopRow}>
          <View>
            <Text style={styles.glassLabel}>Niveau 4 • Marchand Étoile</Text>
            <Text style={styles.glassBigNumber}>350 points</Text>
          </View>
          <View style={styles.starCircle}>
            <Text style={styles.starGlyph}>★</Text>
          </View>
        </View>

        <View style={styles.levelTrack}>
          <View style={styles.levelFill} />
        </View>
        <Text style={styles.levelHint}>Nouveau palier atteint ! Vos offres sont prêtes.</Text>

        <View style={styles.rewardsStack}>
          <View style={styles.rewardChip}>
            <View style={[styles.rewardIcon, { backgroundColor: 'rgba(0, 168, 107, 0.22)' }]}>
              <Text style={{ color: '#34D399', fontWeight: '900' }}>✓</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.rewardChipTitle}>Crédit fonds de roulement</Text>
              <Text style={styles.rewardChipSub}>Éligible jusqu’à 35 000 FCFA</Text>
            </View>
          </View>

          <View style={styles.rewardChip}>
            <View style={[styles.rewardIcon, { backgroundColor: 'rgba(245, 158, 11, 0.22)' }]}>
              <Text style={{ color: '#FBBF24', fontWeight: '900' }}>★</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.rewardChipTitle}>Bonus & frais réduits</Text>
              <Text style={styles.rewardChipSub}>+500 FCFA offerts + -25% sur les frais</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  qrCard: {
    width: '86%',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: 20,
    alignItems: 'center',
    gap: 14,
    shadowColor: '#000000',
    shadowOpacity: 0.22,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  qrCardHeader: {
    alignItems: 'center',
    gap: 2,
  },
  qrCardBrand: {
    fontSize: 11,
    fontWeight: '900',
    color: Brand.primary,
    letterSpacing: 1.2,
  },
  qrCardShop: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  qrGrid: {
    padding: 10,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: '#0F172A',
    backgroundColor: '#FFFFFF',
    gap: 2,
  },
  qrRow: {
    flexDirection: 'row',
    gap: 2,
  },
  qrCell: {
    width: 11,
    height: 11,
    borderRadius: 2,
  },
  operatorRow: {
    flexDirection: 'row',
    gap: 8,
  },
  operatorPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  omText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  momoText: {
    color: Brand.mtnMomoText,
    fontSize: 11,
    fontWeight: '800',
  },
  floatingToast: {
    width: '92%',
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    borderRadius: Radius.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  toastDot: {
    width: 34,
    height: 34,
    borderRadius: Radius.full,
    backgroundColor: Brand.growth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastCheck: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  toastTitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    fontWeight: '600',
  },
  toastAmount: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  ptsBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  ptsText: {
    color: '#FBBF24',
    fontSize: 12,
    fontWeight: '800',
  },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Radius.xl,
    padding: 20,
    gap: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  glassLabel: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
    fontWeight: '600',
  },
  glassBigNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  growthPill: {
    backgroundColor: 'rgba(16, 185, 129, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  growthPillText: {
    color: '#34D399',
    fontSize: 13,
    fontWeight: '800',
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 108,
    paddingTop: 8,
  },
  barCol: {
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  barTrack: {
    width: 16,
    height: 82,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: Radius.full,
  },
  dayLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '700',
  },
  miniTxList: {
    gap: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  miniTxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  miniDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.full,
  },
  miniTxName: {
    flex: 1,
    color: 'rgba(255,255,255,0.88)',
    fontSize: 13,
    fontWeight: '600',
  },
  miniTxVal: {
    color: '#34D399',
    fontSize: 13,
    fontWeight: '800',
  },
  starCircle: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(245, 158, 11, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starGlyph: {
    color: '#FBBF24',
    fontSize: 22,
  },
  levelTrack: {
    height: 10,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.16)',
    overflow: 'hidden',
  },
  levelFill: {
    width: '82%',
    height: '100%',
    backgroundColor: Brand.growth,
    borderRadius: Radius.full,
  },
  levelHint: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '600',
  },
  rewardsStack: {
    gap: 10,
  },
  rewardChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 12,
    borderRadius: Radius.md,
  },
  rewardIcon: {
    width: 34,
    height: 34,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardChipTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  rewardChipSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 12,
    marginTop: 2,
  },
});
