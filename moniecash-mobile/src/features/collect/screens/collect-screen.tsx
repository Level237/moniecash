import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Share2, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Radius, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA } from '@/utils/format';
import { MerchantQrCard } from '../components/merchant-qr-card';

const QUICK_AMOUNTS = [1000, 5000, 10000, 25000];

export function CollectScreen() {
  const { merchant, simulatePayment } = useMonieCash();
  const [mode, setMode] = useState<'STATIC' | 'AMOUNT'>('STATIC');
  const [amountInput, setAmountInput] = useState('5000');
  const [note, setNote] = useState('');

  const parsedAmount =
    mode === 'AMOUNT' ? Number(amountInput.replace(/\D/g, '')) || 0 : 0;

  const qrPayload =
    parsedAmount > 0
      ? `https://pay.moniecash.cm/${merchant.merchantCode}?amount=${parsedAmount}`
      : `https://pay.moniecash.cm/${merchant.merchantCode}`;

  const handleShareLink = async () => {
    const message =
      parsedAmount > 0
        ? `Payez ${formatFCFA(parsedAmount)} à ${merchant.businessName} (Orange Money / MTN MoMo) : ${qrPayload}`
        : `Payez ${merchant.businessName} via Orange Money ou MTN MoMo avec MonieCash : ${qrPayload}`;
    await Share.share({ message });
  };

  const handleSimulate = (provider: 'ORANGE_MONEY' | 'MTN_MOMO') => {
    const amount = parsedAmount > 0 ? parsedAmount : 5000;
    const tx = simulatePayment({
      amount,
      provider,
      customerName:
        provider === 'ORANGE_MONEY' ? 'Client Orange Money' : 'Client MTN MoMo',
      note: note || undefined,
    });

    Alert.alert(
      'Paiement reçu',
      `${formatFCFA(tx.amount)} encaissé (+${tx.pointsEarned} pts de croissance).`,
      [
        {
          text: 'Voir le reçu',
          onPress: () => router.replace(`/(modals)/receipt/${tx.id}`),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Top bar sobre sur fond blanc */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={14}
          accessibilityLabel="Fermer"
          style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
          <X size={23} color="#0F172A" strokeWidth={2} />
        </Pressable>

        <Text style={styles.topTitle}>Encaisser</Text>

        <Pressable
          onPress={handleShareLink}
          hitSlop={14}
          accessibilityLabel="Partager le lien"
          style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
          <Share2 size={21} color="#0F172A" strokeWidth={1.9} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Sélecteur QR Boutique / Montant fixe */}
        <View style={styles.segment}>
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
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}>
                <Text
                  style={[
                    styles.segmentText,
                    active && styles.segmentTextActive,
                  ]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Saisie montant rapide si mode Montant fixe */}
        {mode === 'AMOUNT' ? (
          <View style={styles.amountPanel}>
            <View style={styles.amountInputRow}>
              <TextInput
                value={amountInput}
                onChangeText={(t) => setAmountInput(t.replace(/\D/g, ''))}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor="#94A3B8"
                style={styles.amountInput}
              />
              <Text style={styles.amountCurrency}>FCFA</Text>
            </View>

            <View style={styles.quickRow}>
              {QUICK_AMOUNTS.map((val) => {
                const selected = parsedAmount === val;
                return (
                  <Pressable
                    key={val}
                    onPress={() => setAmountInput(String(val))}
                    style={[
                      styles.quickChip,
                      selected && styles.quickChipActive,
                    ]}>
                    <Text
                      style={[
                        styles.quickChipText,
                        selected && styles.quickChipTextActive,
                      ]}>
                      {val.toLocaleString('fr-FR')}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Ajouter un motif (optionnel)"
              placeholderTextColor="#94A3B8"
              style={styles.noteInput}
            />
          </View>
        ) : null}

        {/* Vrai QR Code directement sur fond blanc */}
        <MerchantQrCard
          value={qrPayload}
          businessName={merchant.businessName}
          merchantCode={merchant.merchantCode}
          amount={parsedAmount > 0 ? parsedAmount : undefined}
          note={note.trim() || undefined}
        />

        {/* Actions */}
        <View style={styles.actionsSection}>
          <Pressable
            onPress={handleShareLink}
            style={({ pressed }) => [
              styles.shareBtn,
              { opacity: pressed ? 0.88 : 1 },
            ]}>
            <Share2 size={18} color="#FFFFFF" strokeWidth={2.1} />
            <Text style={styles.shareBtnText}>Partager le lien de paiement</Text>
          </Pressable>

          <View style={styles.demoRow}>
            <Pressable
              onPress={() => handleSimulate('ORANGE_MONEY')}
              style={({ pressed }) => [
                styles.demoBtn,
                { opacity: pressed ? 0.72 : 1 },
              ]}>
              <Text style={styles.demoBtnText}>Simuler Orange Money</Text>
            </Pressable>

            <Pressable
              onPress={() => handleSimulate('MTN_MOMO')}
              style={({ pressed }) => [
                styles.demoBtn,
                { opacity: pressed ? 0.72 : 1 },
              ]}>
              <Text style={styles.demoBtnText}>Simuler MTN MoMo</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
  },
  topTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: 6,
    paddingBottom: Spacing.four,
    justifyContent: 'space-between',
    gap: 20,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: Radius.full,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radius.full,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  segmentText: {
    color: '#64748B',
    fontSize: 13.5,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#0F172A',
    fontWeight: '700',
  },
  amountPanel: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: '#EEF2F6',
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: 8,
  },
  amountInput: {
    color: '#0F172A',
    fontSize: 32,
    fontWeight: '800',
    minWidth: 84,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  amountCurrency: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '700',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickChip: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  quickChipActive: {
    backgroundColor: Brand.primary,
    borderColor: Brand.primary,
  },
  quickChipText: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  quickChipTextActive: {
    color: '#FFFFFF',
  },
  noteInput: {
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    color: '#0F172A',
    fontSize: 13.5,
  },
  actionsSection: {
    gap: 10,
  },
  shareBtn: {
    height: 54,
    borderRadius: Radius.md,
    backgroundColor: Brand.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  shareBtnText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
  demoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  demoBtn: {
    flex: 1,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBtnText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
});
