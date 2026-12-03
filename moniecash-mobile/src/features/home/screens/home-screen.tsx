import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Button, Card } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA, formatShortDate } from '@/utils/format';
import { HomeHeader } from '../components/home-header';

export function HomeScreen() {
  const theme = useTheme();
  const {
    merchant,
    balance,
    hideBalance,
    toggleHideBalance,
    growthPoints,
    level,
    nextLevelPoints,
    transactions,
  } = useMonieCash();

  const progress = Math.min(1, (growthPoints % 100) / 100);
  const recentTx = transactions.slice(0, 4);

  const showComingSoon = (feature: string) => {
    Alert.alert(
      feature,
      'Cette fonctionnalité sera activée dans la prochaine étape de conception MonieCash.'
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.root}>
      <StatusBar style="dark" />

      {/* Header fixe en haut */}
      <HomeHeader
        businessName={merchant.businessName}
        hasUnreadNotifications
        onPressAvatar={() => router.push('/(tabs)/profile')}
        onPressSupport={() =>
          Alert.alert(
            'Support MonieCash',
            'Assistance marchands Douala disponible 7j/7 via WhatsApp et téléphone.'
          )
        }
        onPressNotifications={() =>
          Alert.alert(
            'Notifications',
            '• +12 500 FCFA reçu via Orange Money\n• Vous êtes proche du palier Crédit 35 000 FCFA !'
          )
        }
      />

      {/* Contenu scrollable sous le header fixe */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {/* Carte Solde & CTA Encaisser */}
        <View style={[styles.balanceCard, { backgroundColor: Brand.primary }]}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Solde compte marchand</Text>
            <Pressable onPress={toggleHideBalance} hitSlop={10}>
              <Text style={styles.eyeButton}>
                {hideBalance ? 'Afficher' : 'Masquer'}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.balanceValue}>
            {hideBalance ? '•••••• FCFA' : formatFCFA(balance)}
          </Text>

          <View style={styles.balanceFooter}>
            <Text style={styles.merchantCode}>{merchant.merchantCode}</Text>
            <Text style={styles.locationText}>{merchant.location}</Text>
          </View>

          <Button
            title="Encaisser un client (QR Code)"
            onPress={() => router.push('/(modals)/collect')}
            variant="growth"
            size="md"
            style={styles.collectButton}
          />
        </View>

        {/* Actions rapides */}
        <View style={styles.actionsRow}>
          {[
            { label: 'Retirer', icon: '↓', action: () => showComingSoon('Retrait') },
            { label: 'Transférer', icon: '↗', action: () => showComingSoon('Transfert') },
            { label: 'Factures', icon: '⚡', action: () => showComingSoon('Paiement de factures') },
            { label: 'KYC / CNI', icon: '✓', action: () => router.push('/(modals)/kyc') },
          ].map((item) => (
            <Pressable
              key={item.label}
              onPress={item.action}
              style={({ pressed }) => [
                styles.actionItem,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.actionIconBox, { backgroundColor: theme.primarySoft }]}>
                <Text style={[styles.actionIcon, { color: theme.primary }]}>{item.icon}</Text>
              </View>
              <Text style={[styles.actionLabel, { color: theme.text }]}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Carte Points de croissance */}
        <Pressable onPress={() => router.push('/(tabs)/rewards')}>
          <Card style={styles.growthCard}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={[styles.cardTitle, { color: theme.text }]}>
                  Points de croissance
                </Text>
                <Text style={[styles.cardSub, { color: theme.textSecondary }]}>
                  Encore {Math.max(0, nextLevelPoints - growthPoints)} pts avant le niveau{' '}
                  {level + 1}
                </Text>
              </View>
              <Text style={[styles.pointsBig, { color: theme.growth }]}>
                {growthPoints} pts
              </Text>
            </View>

            <View style={[styles.progressTrack, { backgroundColor: theme.backgroundElement }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.round(progress * 100)}%`, backgroundColor: theme.growth },
                ]}
              />
            </View>
          </Card>
        </Pressable>

        {/* Derniers encaissements */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Activité récente
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/activity')}>
            <Text style={[styles.seeAll, { color: theme.primary }]}>Tout voir</Text>
          </Pressable>
        </View>

        <Card padded={false}>
          {recentTx.map((tx, idx) => {
            const isIn = tx.type === 'PAYMENT_IN';
            return (
              <Pressable
                key={tx.id}
                onPress={() => router.push(`/(modals)/receipt/${tx.id}`)}
                style={[
                  styles.txRow,
                  idx < recentTx.length - 1 && {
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
                  {tx.pointsEarned > 0 ? (
                    <Text style={[styles.txPoints, { color: theme.reward }]}>
                      +{tx.pointsEarned} pts
                    </Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F6F8FB',
  },
  scroll: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  balanceCard: {
    borderRadius: Radius.xl,
    padding: Spacing.four,
    gap: 10,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '600',
  },
  eyeButton: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  merchantCode: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '700',
  },
  locationText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
  },
  collectButton: {
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionItem: {
    flex: 1,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
  },
  actionIconBox: {
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 18,
    fontWeight: '800',
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  growthCard: {
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  cardSub: {
    fontSize: 13,
    marginTop: 2,
  },
  pointsBig: {
    fontSize: 20,
    fontWeight: '900',
  },
  progressTrack: {
    height: 10,
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '700',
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
  txPoints: {
    fontSize: 12,
    fontWeight: '700',
  },
});
