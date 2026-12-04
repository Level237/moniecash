import { ArrowDownLeft, ArrowUpRight, Search, X } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Skeleton } from '@/components/ui';
import { Brand, Radius } from '@/constants/theme';
import type { Transaction } from '@/store/moniecash-context';
import { formatFCFA } from '@/utils/format';

export type ProviderFilter = 'ALL' | 'ORANGE_MONEY' | 'MTN_MOMO';

interface TransactionGroupsProps {
  transactions: Transaction[];
  isLoading?: boolean;
  query: string;
  onChangeQuery: (q: string) => void;
  provider: ProviderFilter;
  onChangeProvider: (p: ProviderFilter) => void;
  onPressTransaction: (id: string) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function getDayBucket(isoDate: string): string {
  const d = new Date(isoDate);
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startDate = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startToday - startDate) / (24 * 3600 * 1000));

  if (diffDays === 0) return 'Aujourd’hui';
  if (diffDays === 1) return 'Hier';
  return 'Plus tôt';
}

function formatTime(isoDate: string): string {
  const d = new Date(isoDate);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function TransactionGroups({
  transactions,
  isLoading = false,
  query,
  onChangeQuery,
  provider,
  onChangeProvider,
  onPressTransaction,
}: TransactionGroupsProps) {
  const grouped = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const tx of transactions) {
      const bucket = getDayBucket(tx.createdAt);
      const list = map.get(bucket) ?? [];
      list.push(tx);
      map.set(bucket, list);
    }
    return Array.from(map.entries());
  }, [transactions]);

  return (
    <View style={styles.container}>
      {/* Barre de recherche discrète */}
      <View style={styles.searchBar}>
        <Search size={17} color="#94A3B8" strokeWidth={2} />
        <TextInput
          value={query}
          onChangeText={onChangeQuery}
          placeholder="Rechercher un client ou une référence"
          placeholderTextColor="#94A3B8"
          style={styles.searchInput}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => onChangeQuery('')} hitSlop={10}>
            <X size={16} color="#64748B" strokeWidth={2} />
          </Pressable>
        ) : null}
      </View>

      {/* Filtres sobres */}
      <View style={styles.filtersRow}>
        {(
          [
            { id: 'ALL', label: 'Tous' },
            { id: 'ORANGE_MONEY', label: 'Orange Money' },
            { id: 'MTN_MOMO', label: 'MTN MoMo' },
          ] as const
        ).map((item) => {
          const active = provider === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => onChangeProvider(item.id)}
              style={[styles.filterPill, active && styles.filterPillActive]}>
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Liste groupée par date ou Skeleton de chargement */}
      {isLoading ? (
        <View style={styles.groups}>
          <View style={styles.groupBlock}>
            <Skeleton width={88} height={12} borderRadius={6} />
            <View style={styles.groupList}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View key={i} style={styles.row}>
                  <Skeleton width={42} height={42} borderRadius={21} />
                  <View style={styles.middle}>
                    <Skeleton width="56%" height={14} borderRadius={6} />
                    <Skeleton
                      width="34%"
                      height={11}
                      borderRadius={6}
                      style={{ marginTop: 4 }}
                    />
                  </View>
                  <View style={styles.right}>
                    <Skeleton width={74} height={14} borderRadius={6} />
                    <Skeleton
                      width={40}
                      height={11}
                      borderRadius={6}
                      style={{ marginTop: 4 }}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      ) : grouped.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Aucune transaction trouvée.</Text>
        </View>
      ) : (
        <View style={styles.groups}>
          {grouped.map(([dayLabel, items]) => (
            <View key={dayLabel} style={styles.groupBlock}>
              <Text style={styles.groupTitle}>{dayLabel}</Text>

              <View style={styles.groupList}>
                {items.map((tx) => {
                  const isIn = tx.type === 'PAYMENT_IN';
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
                      <View style={styles.avatarWrap}>
                        <View style={styles.avatar}>
                          <Text style={styles.avatarText}>
                            {getInitials(tx.counterparty)}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.dirBadge,
                            {
                              backgroundColor: isIn ? Brand.growth : '#64748B',
                            },
                          ]}>
                          {isIn ? (
                            <ArrowDownLeft
                              size={10}
                              color="#FFFFFF"
                              strokeWidth={2.8}
                            />
                          ) : (
                            <ArrowUpRight
                              size={10}
                              color="#FFFFFF"
                              strokeWidth={2.8}
                            />
                          )}
                        </View>
                      </View>

                      <View style={styles.middle}>
                        <Text numberOfLines={1} style={styles.name}>
                          {tx.counterparty}
                        </Text>
                        <Text numberOfLines={1} style={styles.sub}>
                          {providerLabel}
                        </Text>
                      </View>

                      <View style={styles.right}>
                        <Text
                          style={[
                            styles.amount,
                            !isIn && styles.amountOut,
                          ]}>
                          {isIn ? '+' : '-'}
                          {formatFCFA(tx.amount)}
                        </Text>
                        <Text style={styles.time}>{formatTime(tx.createdAt)}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  searchBar: {
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#EEF2F6',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '500',
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: '#F1F5F9',
  },
  filterPillActive: {
    backgroundColor: '#0F172A',
  },
  filterText: {
    color: '#64748B',
    fontSize: 12.5,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  empty: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },
  groups: {
    gap: 20,
  },
  groupBlock: {
    gap: 12,
  },
  groupTitle: {
    color: '#94A3B8',
    fontSize: 12.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  groupList: {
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
    width: 42,
    height: 42,
    borderRadius: Radius.full,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#334155',
    fontSize: 13.5,
    fontWeight: '700',
  },
  dirBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 17,
    height: 17,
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
  sub: {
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
  amountOut: {
    color: '#64748B',
  },
  time: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
});
