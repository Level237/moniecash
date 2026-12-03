import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Button, Card } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA, formatFullDate } from '@/utils/format';

export default function ReceiptModalScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { transactions, merchant } = useMonieCash();

  const tx = transactions.find((t) => t.id === id);

  if (!tx) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.center}>
          <Text style={[styles.title, { color: theme.text }]}>Reçu introuvable</Text>
          <Button title="Fermer" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const providerLabel = tx.provider === 'ORANGE_MONEY' ? 'Orange Money' : 'MTN Mobile Money';

  const handleShare = async () => {
    await Share.share({
      message: [
        `Reçu MonieCash — ${merchant.businessName}`,
        `Montant : ${formatFCFA(tx.amount)}`,
        `Moyen : ${providerLabel}`,
        `Client : ${tx.counterparty}`,
        `Référence : ${tx.reference}`,
        `Date : ${formatFullDate(tx.createdAt)}`,
      ].join('\n'),
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Reçu numérique</Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.close, { color: theme.primary }]}>Fermer</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Card style={styles.receiptCard}>
          <View style={[styles.checkCircle, { backgroundColor: theme.growthSoft }]}>
            <Text style={[styles.checkText, { color: theme.growth }]}>✓</Text>
          </View>

          <Badge label="Paiement confirmé" variant="growth" style={{ alignSelf: 'center' }} />

          <Text style={[styles.amount, { color: theme.text }]}>{formatFCFA(tx.amount)}</Text>
          <Text style={[styles.merchantName, { color: theme.textSecondary }]}>
            {merchant.businessName} • {merchant.location}
          </Text>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.rows}>
            <Row label="Client / Contrepartie" value={tx.counterparty} />
            <Row label="Opérateur" value={providerLabel} />
            <Row label="Frais MonieCash" value={formatFCFA(tx.fee)} />
            <Row label="Net crédité" value={formatFCFA(tx.amount - tx.fee)} />
            <Row label="Points gagnés" value={`+${tx.pointsEarned} pts`} />
            <Row label="Référence" value={tx.reference} />
            <Row label="Date" value={formatFullDate(tx.createdAt)} />
          </View>
        </Card>

        <Button title="Partager le reçu (WhatsApp / SMS)" onPress={handleShare} size="lg" />
      </View>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
  },
  close: {
    fontSize: 15,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    justifyContent: 'space-between',
    paddingBottom: Spacing.four,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  receiptCard: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: Spacing.four,
  },
  checkCircle: {
    width: 60,
    height: 60,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 28,
    fontWeight: '900',
  },
  amount: {
    fontSize: 30,
    fontWeight: '900',
    marginTop: 4,
  },
  merchantName: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    alignSelf: 'stretch',
    marginVertical: 8,
  },
  rows: {
    alignSelf: 'stretch',
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowLabel: {
    fontSize: 13,
  },
  rowValue: {
    fontSize: 13,
    fontWeight: '700',
  },
});
