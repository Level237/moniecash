import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Card } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA, formatShortDate } from '@/utils/format';

type PeriodFilter = 'DAY' | 'WEEK' | 'MONTH';
type ProviderFilter = 'ALL' | 'ORANGE_MONEY' | 'MTN_MOMO';

export default function ActivityTabScreen() {
  const theme = useTheme();
  const { transactions } = useMonieCash();
  const [period, setPeriod] = useState<PeriodFilter>('MONTH');
  const [provider, setProvider] = useState<ProviderFilter>('ALL');

  const filtered = useMemo(() => {
    const now = Date.now();
    const maxAge =
      period === 'DAY'
        ? 24 * 3600 * 1000
        : period === 'WEEK'
          ? 7 * 24 * 3600 * 1000
          : 31 * 24 * 3600 * 1000;

    return transactions.filter((tx) => {
      const withinPeriod = now - new Date(tx.createdAt).getTime() <= maxAge;
      const matchesProvider = provider === 'ALL' || tx.provider === provider;
      return withinPeriod && matchesProvider;
    });
  }, [transactions, period, provider]);

  const totalCollected = useMemo(
    () =>
      filtered
        .filter((tx) => tx.type === 'PAYMENT_IN')
        .reduce((acc, tx) => acc + tx.amount, 0),
    [filtered]
  );

  const countCollected = useMemo(
    () => filtered.filter((tx) => tx.type === 'PAYMENT_IN').length,
    [filtered]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: theme.text }]}>Activité & Ventes</Text>

        {/* Sélecteur de période */}
        <View style={[styles.segmentBar, { backgroundColor: theme.backgroundElement }]}>
          {(
            [
              { id: 'DAY', label: 'Jour' },
              { id: 'WEEK', label: 'Semaine' },
              { id: 'MONTH', label: 'Mois' },
            ] as const
          ).map((item) => {
            const active = period === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setPeriod(item.id)}
                style={[
                  styles.segmentItem,
                  active && { backgroundColor: theme.surface },
                ]}>
                <Text
                  style={[
                    styles.segmentLabel,
                    { color: active ? theme.primary : theme.textSecondary },
                  ]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* KPIs */}
        <View style={styles.kpiRow}>
          <Card style={styles.kpiCard}>
            <Text style={[styles.kpiLabel, { color: theme.textSecondary }]}>
              Total encaissé
            </Text>
            <Text style={[styles.kpiValue, { color: theme.growth }]}>
              {formatFCFA(totalCollected)}
            </Text>
          </Card>
          <Card style={styles.kpiCard}>
            <Text style={[styles.kpiLabel, { color: theme.textSecondary }]}>
              Encaissements
            </Text>
            <Text style={[styles.kpiValue, { color: theme.text }]}>
              {countCollected}
            </Text>
          </Card>
        </View>

        {/* Filtres opérateurs */}
        <View style={styles.filterRow}>
          {(
            [
              { id: 'ALL', label: 'Tous' },
              { id: 'ORANGE_MONEY', label: 'Orange Money' },
              { id: 'MTN_MOMO', label: 'MTN MoMo' },
            ] as const
          ).map((f) => {
            const active = provider === f.id;
            return (
              <Pressable
                key={f.id}
                onPress={() => setProvider(f.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.primary : theme.surface,
                    borderColor: active ? theme.primary : theme.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? '#FFFFFF' : theme.textSecondary },
                  ]}>
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Liste des transactions */}
        <Card padded={false}>
          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                Aucune transaction sur cette période.
              </Text>
            </View>
          ) : (
            filtered.map((tx, idx) => {
              const isIn = tx.type === 'PAYMENT_IN';
              return (
                <Pressable
                  key={tx.id}
                  onPress={() => router.push(`/(modals)/receipt/${tx.id}`)}
                  style={[
                    styles.txRow,
                    idx < filtered.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.border,
                    },
                  ]}>
                  <View style={styles.txLeft}>
                    <Text style={[styles.txTitle, { color: theme.text }]}>
                      {tx.counterparty}
                    </Text>
                    <View style={styles.txMeta}>
                      <Badge
                        label={tx.provider === 'ORANGE_MONEY' ? 'Orange Money' : 'MTN MoMo'}
                        variant={tx.provider === 'ORANGE_MONEY' ? 'om' : 'momo'}
                      />
                      <Text style={[styles.txDate, { color: theme.textSecondary }]}>
                        {formatShortDate(tx.createdAt)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.txRight}>
                    <Text
                      style={[
                        styles.txAmount,
                        { color: isIn ? theme.growth : theme.text },
                      ]}>
                      {isIn ? '+' : '-'}
                      {formatFCFA(tx.amount)}
                    </Text>
                    <Text style={[styles.txRef, { color: theme.textSecondary }]}>
                      Reçu →
                    </Text>
                  </View>
                </Pressable>
              );
            })
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '900',
  },
  segmentBar: {
    flexDirection: 'row',
    borderRadius: Radius.md,
    padding: 4,
    gap: 4,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.sm,
    alignItems: 'center',
  },
  segmentLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 12,
  },
  kpiCard: {
    flex: 1,
    gap: 6,
  },
  kpiLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  empty: {
    padding: Spacing.four,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.three,
  },
  txLeft: {
    gap: 6,
    flex: 1,
  },
  txTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  txMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  txDate: {
    fontSize: 12,
  },
  txRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  txAmount: {
    fontSize: 15,
    fontWeight: '800',
  },
  txRef: {
    fontSize: 12,
    fontWeight: '600',
  },
});
