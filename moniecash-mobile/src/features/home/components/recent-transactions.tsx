import { ArrowDownLeft, ArrowUpRight } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Skeleton } from '@/components/ui';
import { Brand, Radius } from '@/constants/theme';
import type { Transaction } from '@/store/moniecash-context';
import { formatFCFA, formatShortDate } from '@/utils/format';

interface RecentTransactionsProps {
  transactions: Transaction[];
  isLoading?: boolean;
  onPressSeeAll: () => void;
  onPressTransaction: (id: string) => void;
}

const AVATAR_TONES = [
  { bg: '#E8EEFF', text: '#0432F3' },
  { bg: '#FEF3C7', text: '#B45309' },
  { bg: '#ECFDF5', text: '#047857' },
  { bg: '#F1F5F9', text: '#334155' },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function RecentTransactions({
  transactions,
  isLoading = false,
  onPressSeeAll,
  onPressTransaction,
}: RecentTransactionsProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Historique des transactions</Text>
        <Pressable onPress={onPressSeeAll} hitSlop={10}>
          <Text style={styles.seeAll}>Tout voir</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View style={styles.list}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={styles.row}>
              <Skeleton width={44} height={44} borderRadius={22} />
              <View style={styles.middle}>
                <Skeleton width="58%" height={14} borderRadius={6} />
                <Skeleton width="36%" height={11} borderRadius={6} style={{ marginTop: 4 }} />
              </View>
              <View style={styles.right}>
                <Skeleton width={76} height={14} borderRadius={6} />
                <Skeleton width={52} height={11} borderRadius={6} style={{ marginTop: 4 }} />
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.list}>
        {transactions.map((tx, idx) => {
          const isIn = tx.type === 'PAYMENT_IN';
          const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
          const providerLabel =
            tx.provider === 'ORANGE_MONEY'
              ? 'Orange Money'
              : tx.provider === 'MTN_MOMO'
                ? 'MTN MoMo'
                : 'MonieCash';

          return (
            <Pressable
              key={tx.id}
              onPress={() => onPressTransaction(tx.id)}
              style={({ pressed }) => [
                styles.row,
                { opacity: pressed ? 0.72 : 1 },
              ]}>
              {/* Avatar client + mini badge direction */}
              <View style={styles.avatarWrap}>
                <View style={[styles.avatar, { backgroundColor: tone.bg }]}>
                  <Text style={[styles.avatarText, { color: tone.text }]}>
                    {getInitials(tx.counterparty)}
                  </Text>
                </View>
                <View
                  style={[
                    styles.dirBadge,
                    {
                      backgroundColor: isIn ? Brand.growth : Brand.reward,
                    },
                  ]}>
                  {isIn ? (
                    <ArrowDownLeft size={10} color="#FFFFFF" strokeWidth={2.8} />
                  ) : (
                    <ArrowUpRight size={10} color="#FFFFFF" strokeWidth={2.8} />
                  )}
                </View>
              </View>

              {/* Nom + opérateur */}
              <View style={styles.middle}>
                <Text numberOfLines={1} style={styles.name}>
                  {tx.counterparty}
                </Text>
                <Text numberOfLines={1} style={styles.subtitle}>
                  {providerLabel}
                </Text>
              </View>

              {/* Montant + date */}
              <View style={styles.right}>
                <Text style={styles.amount}>
                  {isIn ? '+' : '-'}
                  {formatFCFA(tx.amount)}
                </Text>
                <Text style={styles.date}>{formatShortDate(tx.createdAt)}</Text>
              </View>
            </Pressable>
          );
        })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  seeAll: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
  },
  dirBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
  },
  right: {
    alignItems: 'flex-end',
    gap: 2,
  },
  amount: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  date: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
});
