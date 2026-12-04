import {
  Check,
  Gift,
  Landmark,
  Lock,
  Percent,
  PiggyBank,
  ShieldCheck,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import type { KycStatus, RewardItem } from '@/store/moniecash-context';

type RewardFilter = 'ALL' | 'AVAILABLE' | 'LOCKED';

interface RewardsListProps {
  rewards: RewardItem[];
  growthPoints: number;
  kycStatus: KycStatus;
  onClaimReward: (item: RewardItem) => void;
}

function getRewardIcon(type: RewardItem['type']) {
  switch (type) {
    case 'BONUS':
      return Gift;
    case 'FEE_DISCOUNT':
      return Percent;
    case 'CREDIT':
      return Landmark;
    case 'SAVINGS':
      return PiggyBank;
  }
}

export function RewardsList({
  rewards,
  growthPoints,
  kycStatus,
  onClaimReward,
}: RewardsListProps) {
  const [filter, setFilter] = useState<RewardFilter>('ALL');

  const filtered = useMemo(() => {
    if (filter === 'AVAILABLE') {
      return rewards.filter((r) => growthPoints >= r.requiredPoints);
    }
    if (filter === 'LOCKED') {
      return rewards.filter((r) => growthPoints < r.requiredPoints);
    }
    return rewards;
  }, [rewards, filter, growthPoints]);

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Vos avantages</Text>

        <View style={styles.filterPills}>
          {(
            [
              { id: 'ALL', label: 'Tous' },
              { id: 'AVAILABLE', label: 'Débloqués' },
              { id: 'LOCKED', label: 'À venir' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setFilter(tab.id)}
                style={[
                  styles.filterPill,
                  active && styles.filterPillActive,
                ]}>
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.list}>
        {filtered.map((item, idx) => {
          const unlocked = growthPoints >= item.requiredPoints;
          const missing = Math.max(0, item.requiredPoints - growthPoints);
          const needsKyc = item.requiresKyc && kycStatus !== 'VERIFIED';
          const Icon = getRewardIcon(item.type);

          // Système d'icônes sobre et cohérent (pas d'arc-en-ciel pastel)
          const iconColor = item.claimed
            ? Brand.growth
            : unlocked
              ? '#0F172A'
              : '#94A3B8';

          return (
            <View
              key={item.id}
              style={[
                styles.row,
                idx < filtered.length - 1 && styles.rowDivider,
              ]}>
              <View style={styles.iconBox}>
                <Icon size={20} color={iconColor} strokeWidth={1.9} />
              </View>

              <View style={styles.content}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemDesc}>{item.description}</Text>

                <View style={styles.bottomRow}>
                  <Text style={styles.pointsMeta}>
                    Coût : {item.requiredPoints} pts
                  </Text>

                  {item.claimed ? (
                    <View style={styles.claimedBadge}>
                      <Check size={13} color={Brand.growth} strokeWidth={2.6} />
                      <Text style={styles.claimedText}>Activé</Text>
                    </View>
                  ) : unlocked ? (
                    <Pressable
                      onPress={() => onClaimReward(item)}
                      style={({ pressed }) => [
                        styles.actionBtn,
                        needsKyc && styles.actionBtnDark,
                        { opacity: pressed ? 0.8 : 1 },
                      ]}>
                      {needsKyc ? (
                        <ShieldCheck size={13} color="#FFFFFF" strokeWidth={2.2} />
                      ) : null}
                      <Text style={styles.actionBtnText}>
                        {needsKyc ? 'Vérifier CNI' : 'Activer'}
                      </Text>
                    </Pressable>
                  ) : (
                    <View style={styles.lockedBadge}>
                      <Lock size={12} color="#94A3B8" strokeWidth={2.2} />
                      <Text style={styles.lockedText}>Manque {missing} pts</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  filterPills: {
    flexDirection: 'row',
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
    backgroundColor: '#F1F5F9',
  },
  filterPillActive: {
    backgroundColor: '#0F172A',
  },
  filterText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  list: {
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  itemTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  itemDesc: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 18.5,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  pointsMeta: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Brand.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.full,
  },
  actionBtnDark: {
    backgroundColor: '#0F172A',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  claimedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  claimedText: {
    color: Brand.growth,
    fontSize: 12,
    fontWeight: '700',
  },
  lockedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  lockedText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
