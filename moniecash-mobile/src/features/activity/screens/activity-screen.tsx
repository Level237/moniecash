import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA } from '@/utils/format';
import { ActivityHeatmapModal } from '../components/activity-heatmap-modal';
import { ActivityHero, type ActivityPeriod } from '../components/activity-hero';
import {
  TransactionGroups,
  type ProviderFilter,
} from '../components/transaction-groups';

const HERO_SKY_GRADIENT =
  'linear-gradient(180deg, #0432F3 0%, #1E5EFF 48%, #60A5FA 100%)';

const DAY_LABELS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export function ActivityScreen() {
  const { transactions, merchant } = useMonieCash();
  const [period, setPeriod] = useState<ActivityPeriod>('MONTH');
  const [provider, setProvider] = useState<ProviderFilter>('ALL');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);

  // Skeleton réaliste à l'ouverture et à chaque changement de période
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [period]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRefreshing(false);
    }, 900);
  }, []);

  const periodFiltered = useMemo(() => {
    const now = Date.now();
    const maxAge =
      period === 'DAY'
        ? 24 * 3600 * 1000
        : period === 'WEEK'
          ? 7 * 24 * 3600 * 1000
          : 31 * 24 * 3600 * 1000;

    return transactions.filter(
      (tx) => now - new Date(tx.createdAt).getTime() <= maxAge
    );
  }, [transactions, period]);

  const visibleTransactions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return periodFiltered.filter((tx) => {
      const matchProvider = provider === 'ALL' || tx.provider === provider;
      const matchQuery =
        !q ||
        tx.counterparty.toLowerCase().includes(q) ||
        tx.reference.toLowerCase().includes(q);
      return matchProvider && matchQuery;
    });
  }, [periodFiltered, provider, query]);

  const totalCollected = useMemo(
    () =>
      periodFiltered
        .filter((tx) => tx.type === 'PAYMENT_IN')
        .reduce((sum, tx) => sum + tx.amount, 0),
    [periodFiltered]
  );

  const countCollected = useMemo(
    () => periodFiltered.filter((tx) => tx.type === 'PAYMENT_IN').length,
    [periodFiltered]
  );

  // 7 derniers jours pour le mini graphique
  const dailyBars = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }).map((_, offset) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - offset));
      const dayTotal = transactions
        .filter((tx) => {
          if (tx.type !== 'PAYMENT_IN') return false;
          const td = new Date(tx.createdAt);
          return (
            td.getDate() === d.getDate() &&
            td.getMonth() === d.getMonth() &&
            td.getFullYear() === d.getFullYear()
          );
        })
        .reduce((sum, tx) => sum + tx.amount, 0);

      return {
        label: DAY_LABELS[d.getDay()],
        value: dayTotal,
        isToday: offset === 6,
      };
    });
  }, [transactions]);

  const handleExport = async () => {
    const periodName =
      period === 'DAY' ? 'du jour' : period === 'WEEK' ? 'de la semaine' : 'du mois';
    await Share.share({
      message: [
        `Relevé MonieCash — ${merchant.businessName}`,
        `Période : Ventes ${periodName}`,
        `Total encaissé : ${formatFCFA(totalCollected)}`,
        `Nombre d'encaissements : ${countCollected}`,
      ].join('\n'),
    });
  };

  return (
    <View style={[styles.root, { backgroundImage: HERO_SKY_GRADIENT }]}>
      <StatusBar style="light" />

      <SafeAreaView edges={['top']} style={styles.safeTop}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#FFFFFF"
              colors={[Brand.primary]}
            />
          }>
          <ActivityHero
            period={period}
            onChangePeriod={setPeriod}
            totalCollected={totalCollected}
            countCollected={countCollected}
            dailyBars={dailyBars}
            isLoading={isLoading}
            onPressCalendar={() => setCalendarOpen(true)}
            onExport={handleExport}
          />

          <View style={styles.whiteSheet}>
            <TransactionGroups
              transactions={visibleTransactions}
              isLoading={isLoading}
              query={query}
              onChangeQuery={setQuery}
              provider={provider}
              onChangeProvider={setProvider}
              onPressTransaction={(id) => router.push(`/(modals)/receipt/${id}`)}
            />
          </View>
        </ScrollView>
      </SafeAreaView>

      <ActivityHeatmapModal
        visible={calendarOpen}
        transactions={transactions}
        onClose={() => setCalendarOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Brand.primary,
  },
  safeTop: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.three,
    paddingTop: 20,
    paddingBottom: Spacing.five,
  },
});
