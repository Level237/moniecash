import { router } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Button, Card } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function RewardsTabScreen() {
  const theme = useTheme();
  const {
    growthPoints,
    level,
    nextLevelPoints,
    indicators,
    rewards,
    merchant,
    claimReward,
  } = useMonieCash();

  const progress = Math.min(1, (growthPoints % 100) / 100);

  const handleClaim = (rewardId: string, requiresKyc: boolean, title: string) => {
    if (requiresKyc && merchant.kycStatus !== 'VERIFIED') {
      Alert.alert(
        'Identification CNI requise',
        'Pour activer cette offre financière, vérifiez votre Carte Nationale d’Identité (CNI).',
        [
          { text: 'Plus tard', style: 'cancel' },
          { text: 'Vérifier ma CNI', onPress: () => router.push('/(modals)/kyc') },
        ]
      );
      return;
    }

    const ok = claimReward(rewardId);
    if (ok) {
      Alert.alert('Félicitations !', `Vous avez débloqué : ${title}`);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: theme.text }]}>Bonus & Cadeaux</Text>

        {/* Carte Niveau */}
        <View style={[styles.heroCard, { backgroundColor: Brand.growth }]}>
          <View style={styles.rowBetween}>
            <Text style={styles.heroLevel}>Niveau {level} • Marchand Actif</Text>
            <Text style={styles.heroPoints}>{growthPoints} pts</Text>
          </View>
          <Text style={styles.heroSubtitle}>
            Plus vous encaissez régulièrement, plus vous débloquez d’avantages financiers.
          </Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
          <Text style={styles.heroCaption}>
            {nextLevelPoints - growthPoints} points restants pour le niveau {level + 1}
          </Text>
        </View>

        {/* 5 indicateurs de croissance */}
        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Vos 5 indicateurs de croissance
          </Text>
          <View style={styles.indicatorsList}>
            {indicators.map((ind) => (
              <View key={ind.id} style={styles.indicatorRow}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.indicatorLabel, { color: theme.text }]}>
                    {ind.label}
                  </Text>
                  <Text style={[styles.indicatorScore, { color: theme.primary }]}>
                    {ind.score}%
                  </Text>
                </View>
                <View style={[styles.miniTrack, { backgroundColor: theme.backgroundElement }]}>
                  <View
                    style={[
                      styles.miniFill,
                      { width: `${ind.score}%`, backgroundColor: theme.primary },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Catalogue récompenses */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Vos récompenses & opportunités
        </Text>

        {rewards.map((item) => {
          const unlocked = growthPoints >= item.requiredPoints;
          const missing = Math.max(0, item.requiredPoints - growthPoints);

          return (
            <Card key={item.id} style={styles.rewardCard}>
              <View style={styles.rowBetween}>
                <Badge
                  label={`${item.requiredPoints} points`}
                  variant={unlocked ? 'growth' : 'neutral'}
                />
                {item.requiresKyc ? (
                  <Badge
                    label={merchant.kycStatus === 'VERIFIED' ? 'CNI vérifiée' : 'CNI requise'}
                    variant={merchant.kycStatus === 'VERIFIED' ? 'primary' : 'reward'}
                  />
                ) : null}
              </View>

              <Text style={[styles.rewardTitle, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.rewardDesc, { color: theme.textSecondary }]}>
                {item.description}
              </Text>

              {item.claimed ? (
                <Badge label="Récompense activée ✓" variant="growth" />
              ) : unlocked ? (
                <Button
                  title={
                    item.requiresKyc && merchant.kycStatus !== 'VERIFIED'
                      ? 'Vérifier ma CNI pour activer'
                      : 'Débloquer maintenant'
                  }
                  onPress={() => handleClaim(item.id, item.requiresKyc, item.title)}
                  variant={item.type === 'CREDIT' ? 'primary' : 'growth'}
                  size="sm"
                />
              ) : (
                <Text style={[styles.lockedText, { color: theme.textSecondary }]}>
                  Encore {missing} points pour débloquer cette offre
                </Text>
              )}
            </Card>
          );
        })}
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
  heroCard: {
    borderRadius: Radius.xl,
    padding: Spacing.four,
    gap: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLevel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  heroPoints: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  track: {
    height: 10,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.28)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
  },
  heroCaption: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionCard: {
    gap: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  indicatorsList: {
    gap: 12,
  },
  indicatorRow: {
    gap: 6,
  },
  indicatorLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  indicatorScore: {
    fontSize: 13,
    fontWeight: '800',
  },
  miniTrack: {
    height: 6,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  miniFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
  rewardCard: {
    gap: 10,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  rewardDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  lockedText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
