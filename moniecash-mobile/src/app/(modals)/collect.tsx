import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, Input, QrCodeDisplay } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA } from '@/utils/format';

export default function CollectModalScreen() {
  const theme = useTheme();
  const { merchant, simulatePayment } = useMonieCash();
  const [mode, setMode] = useState<'STATIC' | 'AMOUNT'>('STATIC');
  const [amountInput, setAmountInput] = useState('5000');
  const [note, setNote] = useState('');

  const parsedAmount = mode === 'AMOUNT' ? Number(amountInput.replace(/\D/g, '')) || 0 : 0;
  const qrPayload =
    parsedAmount > 0
      ? `moniecash://pay/${merchant.merchantCode}?amount=${parsedAmount}`
      : `moniecash://pay/${merchant.merchantCode}`;

  const handleShareLink = async () => {
    const label =
      parsedAmount > 0
        ? `Payez ${formatFCFA(parsedAmount)} à ${merchant.businessName} via Orange Money ou MTN MoMo : https://pay.moniecash.cm/${merchant.merchantCode}?amount=${parsedAmount}`
        : `Payez ${merchant.businessName} via Orange Money ou MTN MoMo avec MonieCash : https://pay.moniecash.cm/${merchant.merchantCode}`;

    await Share.share({ message: label });
  };

  const handleSimulate = (provider: 'ORANGE_MONEY' | 'MTN_MOMO') => {
    const amount = parsedAmount > 0 ? parsedAmount : 5000;
    const tx = simulatePayment({
      amount,
      provider,
      customerName: provider === 'ORANGE_MONEY' ? 'Client Orange Money' : 'Client MTN MoMo',
      note: note || undefined,
    });

    Alert.alert(
      'Paiement reçu !',
      `${formatFCFA(tx.amount)} encaissé (+${tx.pointsEarned} points de croissance).`,
      [
        {
          text: 'Voir le reçu',
          onPress: () => router.replace(`/(modals)/receipt/${tx.id}`),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Encaisser</Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.close, { color: theme.primary }]}>Fermer</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Sélecteur QR Statique / Montant fixe */}
        <View style={[styles.segment, { backgroundColor: theme.backgroundElement }]}>
          {(
            [
              { id: 'STATIC', label: 'QR Boutique' },
              { id: 'AMOUNT', label: 'Montant fixe' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setMode(tab.id)}
                style={[styles.segmentBtn, active && { backgroundColor: theme.surface }]}>
                <Text
                  style={[
                    styles.segmentLabel,
                    { color: active ? theme.primary : theme.textSecondary },
                  ]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {mode === 'AMOUNT' ? (
          <Card style={styles.amountCard}>
            <Input
              label="Montant à encaisser"
              value={amountInput}
              onChangeText={setAmountInput}
              suffix="FCFA"
              keyboardType="number-pad"
              placeholder="5000"
            />
            <Input
              label="Libellé (optionnel)"
              value={note}
              onChangeText={setNote}
              placeholder="Ex. Achat riz 25kg"
            />
          </Card>
        ) : null}

        <QrCodeDisplay
          value={qrPayload}
          businessName={merchant.businessName}
          merchantCode={merchant.merchantCode}
          amount={parsedAmount > 0 ? parsedAmount : undefined}
        />

        <Button
          title="Partager le lien de paiement"
          onPress={handleShareLink}
          variant="outline"
        />

        {/* Bloc simulation pour tester le parcours complet */}
        <Card style={styles.demoCard}>
          <Text style={[styles.demoTitle, { color: theme.text }]}>
            Simuler un paiement client (Démo)
          </Text>
          <Text style={[styles.demoSub, { color: theme.textSecondary }]}>
            Testez l’encaissement temps réel, le crédit du solde, les points de croissance et le
            reçu numérique.
          </Text>
          <View style={styles.demoRow}>
            <Pressable
              onPress={() => handleSimulate('ORANGE_MONEY')}
              style={[styles.providerBtn, { backgroundColor: Brand.orangeMoney }]}>
              <Text style={styles.omBtnText}>Simuler OM</Text>
            </Pressable>
            <Pressable
              onPress={() => handleSimulate('MTN_MOMO')}
              style={[styles.providerBtn, { backgroundColor: Brand.mtnMomo }]}>
              <Text style={styles.momoBtnText}>Simuler MoMo</Text>
            </Pressable>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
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
  scroll: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.five,
    gap: Spacing.three,
  },
  segment: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: Radius.md,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.sm,
    alignItems: 'center',
  },
  segmentLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  amountCard: {
    gap: 12,
  },
  demoCard: {
    gap: 10,
  },
  demoTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  demoSub: {
    fontSize: 13,
    lineHeight: 19,
  },
  demoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  providerBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  omBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  momoBtnText: {
    color: Brand.mtnMomoText,
    fontWeight: '800',
    fontSize: 14,
  },
});
