import { ArrowDown, ArrowUp, QrCode, Zap } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Skeleton } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';

interface BalanceHeroProps {
  balance: number;
  isLoadingBalance?: boolean;
  hideBalance: boolean;
  growthPoints: number;
  level: number;
  nextLevelPoints: number;
  onCollect: () => void;
  onWithdraw: () => void;
  onTransfer: () => void;
  onBills: () => void;
  onPressGrowth: () => void;
}

function formatNumber(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function BalanceHero({
  balance,
  isLoadingBalance = false,
  hideBalance,
  growthPoints,
  level,
  nextLevelPoints,
  onCollect,
  onWithdraw,
  onTransfer,
  onBills,
  onPressGrowth,
}: BalanceHeroProps) {
  const remainingPoints = Math.max(0, nextLevelPoints - growthPoints);
  const progressPct = Math.min(100, Math.round((growthPoints / nextLevelPoints) * 100));

  const actions = [
    {
      key: 'collect',
      label: 'Encaisser',
      icon: <QrCode size={21} color="#FFFFFF" strokeWidth={2} />,
      onPress: onCollect,
    },
    {
      key: 'transfer',
      label: 'Transférer',
      icon: <ArrowUp size={21} color="#FFFFFF" strokeWidth={2} />,
      onPress: onTransfer,
    },
    {
      key: 'withdraw',
      label: 'Retirer',
      icon: <ArrowDown size={21} color="#FFFFFF" strokeWidth={2} />,
      onPress: onWithdraw,
    },
    {
      key: 'bills',
      label: 'Factures',
      icon: <Zap size={20} color="#FFFFFF" strokeWidth={2} />,
      onPress: onBills,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Solde centré avec skeleton de chargement backend */}
      <View style={styles.balanceBlock}>
        <Text style={styles.balanceLabel}>Solde marchand</Text>
        {isLoadingBalance ? (
          <View style={styles.skeletonBalanceWrap}>
            <Skeleton width={196} height={40} borderRadius={12} tone="on-blue" />
          </View>
        ) : (
          <View style={styles.amountRow}>
            <Text style={styles.amountValue}>
              {hideBalance ? '••••••' : formatNumber(balance)}
            </Text>
            <Text style={styles.currency}>FCFA</Text>
          </View>
        )}
      </View>

      {/* 4 actions circulaires translucides */}
      <View style={styles.actionsRow}>
        {actions.map((item) => (
          <Pressable
            key={item.key}
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.actionCol,
              { opacity: pressed ? 0.72 : 1 },
            ]}>
            <View style={styles.actionCircle}>{item.icon}</View>
            <Text style={styles.actionLabel}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Carte givrée Points de croissance */}
      <Pressable
        onPress={onPressGrowth}
        style={({ pressed }) => [
          styles.goalCard,
          { opacity: pressed ? 0.92 : 1 },
        ]}>
        <Text style={styles.goalTitle}>Vos points de croissance</Text>

        <View style={styles.goalMetricsRow}>
          <Text style={styles.goalCurrent}>{growthPoints} pts</Text>
          <Text style={styles.goalTarget}>
            {nextLevelPoints} pts (Niv. {level + 1})
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
        </View>

        <Text style={styles.goalCaption}>
          Encore {remainingPoints} pts pour débloquer le niveau {level + 1}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
    gap: 22,
  },
  balanceBlock: {
    alignItems: 'center',
    gap: 6,
  },
  skeletonBalanceWrap: {
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.84)',
    fontSize: 13.5,
    fontWeight: '500',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 7,
  },
  amountValue: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  currency: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 18,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  actionCol: {
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  actionCircle: {
    width: 52,
    height: 52,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
  },
  goalCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.86)',
    borderRadius: 18,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  goalTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  goalMetricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  goalCurrent: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  goalTarget: {
    color: '#64748B',
    fontSize: 12.5,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(15, 23, 42, 0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radius.full,
    backgroundColor: Brand.primary,
  },
  goalCaption: {
    color: '#475569',
    fontSize: 12.5,
    fontWeight: '500',
  },
});
