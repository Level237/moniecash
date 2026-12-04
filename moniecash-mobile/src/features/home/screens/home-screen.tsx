import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';
import { BalanceHero } from '../components/balance-hero';
import { HomeHeader } from '../components/home-header';
import { MonthlyOverviewBanner } from '../components/monthly-overview-banner';
import { RecentTransactions } from '../components/recent-transactions';

const HERO_SKY_GRADIENT =
  'linear-gradient(180deg, #0432F3 0%, #1E5EFF 48%, #60A5FA 100%)';

const MONTHS_FR = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

export function HomeScreen() {
  const {
    balance,
    hideBalance,
    toggleHideBalance,
    growthPoints,
    level,
    nextLevelPoints,
    transactions,
    unreadNotificationsCount,
  } = useMonieCash();

  // Simule le chargement initial depuis le backend (solde puis historique en cascade)
  const [isLoadingBalance, setIsLoadingBalance] = useState(true);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setIsLoadingBalance(false), 1100);
    const t2 = setTimeout(() => setIsLoadingTransactions(false), 1400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setIsLoadingBalance(true);
    setIsLoadingTransactions(true);
    setTimeout(() => setIsLoadingBalance(false), 950);
    setTimeout(() => {
      setIsLoadingTransactions(false);
      setRefreshing(false);
    }, 1200);
  }, []);

  const recentTx = transactions.slice(0, 5);
  const currentMonth = MONTHS_FR[new Date().getMonth()] ?? 'ce mois';

  const showComingSoon = (feature: string) => {
    Alert.alert(
      feature,
      'Cette fonctionnalité sera activée dans la prochaine étape de conception MonieCash.'
    );
  };

  return (
    <View style={[styles.root, { backgroundImage: HERO_SKY_GRADIENT }]}>
      <StatusBar style="light" />

      <SafeAreaView edges={['top']} style={styles.safeTop}>
        {/* Header fixe en haut sur le fond bleu */}
        <HomeHeader
          hideBalance={hideBalance}
          hasUnreadNotifications={unreadNotificationsCount > 0}
          onPressLogo={() => router.push('/(tabs)/profile')}
          onToggleHideBalance={toggleHideBalance}
          onPressNotifications={() => router.push('/(modals)/notifications')}
        />

        {/* ScrollView : Hero bleu + Feuille blanche arrondie */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#FFFFFF"
              colors={[Brand.primary]}
            />
          }>
          <BalanceHero
            balance={balance}
            isLoadingBalance={isLoadingBalance}
            hideBalance={hideBalance}
            growthPoints={growthPoints}
            level={level}
            nextLevelPoints={nextLevelPoints}
            onCollect={() => router.push('/(modals)/collect')}
            onTransfer={() => showComingSoon('Transfert')}
            onWithdraw={() => showComingSoon('Retrait')}
            onBills={() => showComingSoon('Paiement de factures')}
            onPressGrowth={() => router.push('/(tabs)/rewards')}
          />

          {/* Feuille blanche inférieure */}
          <View style={styles.whiteSheet}>
            <MonthlyOverviewBanner
              monthLabel={currentMonth}
              onPress={() => router.push('/(tabs)/activity')}
            />

            <RecentTransactions
              transactions={recentTx}
              isLoading={isLoadingTransactions}
              onPressSeeAll={() => router.push('/(tabs)/activity')}
              onPressTransaction={(id) => router.push(`/(modals)/receipt/${id}`)}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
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
    gap: 22,
  },
});
