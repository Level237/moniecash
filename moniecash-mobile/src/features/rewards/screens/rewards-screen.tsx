import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';
import { useMonieCash, type RewardItem } from '@/store/moniecash-context';
import { GrowthIndicators } from '../components/growth-indicators';
import { RewardsHero } from '../components/rewards-hero';
import { RewardsList } from '../components/rewards-list';

const HERO_SKY_GRADIENT =
  'linear-gradient(180deg, #0432F3 0%, #1E5EFF 48%, #60A5FA 100%)';

export function RewardsScreen() {
  const {
    growthPoints,
    level,
    nextLevelPoints,
    indicators,
    rewards,
    merchant,
    claimReward,
  } = useMonieCash();

  const unlockedCount = rewards.filter(
    (r) => !r.claimed && growthPoints >= r.requiredPoints
  ).length;

  const handleClaim = (item: RewardItem) => {
    if (item.requiresKyc && merchant.kycStatus !== 'VERIFIED') {
      Alert.alert(
        'Vérification CNI requise',
        'Pour activer cette offre financière, vérifiez votre Carte Nationale d’Identité (CNI).',
        [
          { text: 'Plus tard', style: 'cancel' },
          { text: 'Vérifier ma CNI', onPress: () => router.push('/(modals)/kyc') },
        ]
      );
      return;
    }

    const ok = claimReward(item.id);
    if (ok) {
      const extra =
        item.id === 'rew-bonus-500'
          ? ' +500 FCFA crédités sur votre solde marchand.'
          : '';
      Alert.alert(
        'Avantage activé',
        `${item.title} activé (-${item.requiredPoints} pts déduits).${extra}`
      );
    }
  };

  return (
    <View style={[styles.root, { backgroundImage: HERO_SKY_GRADIENT }]}>
      <StatusBar style="light" />

      <SafeAreaView edges={['top']} style={styles.safeTop}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}>
          <RewardsHero
            growthPoints={growthPoints}
            level={level}
            nextLevelPoints={nextLevelPoints}
            unlockedCount={unlockedCount}
          />

          <View style={styles.whiteSheet}>
            <RewardsList
              rewards={rewards}
              growthPoints={growthPoints}
              kycStatus={merchant.kycStatus}
              onClaimReward={handleClaim}
            />

            <GrowthIndicators indicators={indicators} />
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
    paddingTop: 22,
    paddingBottom: Spacing.five,
    gap: 24,
  },
});
