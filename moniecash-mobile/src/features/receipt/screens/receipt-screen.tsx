import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Check, Copy, Share2, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';

import { BrandLogo } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';
import { formatFCFA, formatFullDate } from '@/utils/format';

interface ReceiptScreenProps {
  transactionId?: string;
}

const MONO = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

/**
 * Génère un code-barres 1D vectoriel réaliste (façon Code 128) à partir de la référence.
 */
function buildBarcodeBars(reference: string): { x: number; w: number }[] {
  const bars: { x: number; w: number }[] = [];
  let cursor = 0;

  // Barres de début
  bars.push({ x: cursor, w: 2 });
  cursor += 3.5;
  bars.push({ x: cursor, w: 1 });
  cursor += 2.5;
  bars.push({ x: cursor, w: 3 });
  cursor += 4.5;

  let seed = 2166136261;
  for (let i = 0; i < reference.length; i++) {
    seed ^= reference.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
    for (let b = 0; b < 4; b++) {
      seed = Math.imul(seed ^ (i * 19 + b * 7), 16777619);
      const w = ((seed >>> 0) % 3) + 1; // 1, 2 ou 3
      const gap = ((seed >>> 3) % 2) + 1.5; // 1.5 ou 2.5
      bars.push({ x: cursor, w });
      cursor += w + gap;
    }
  }

  // Barres de fin
  bars.push({ x: cursor, w: 3 });
  cursor += 4.5;
  bars.push({ x: cursor, w: 1 });
  cursor += 2.5;
  bars.push({ x: cursor, w: 2 });

  return bars;
}

/**
 * Bord inférieur cranté (dents de scie papier thermique) en SVG.
 */
function SerratedEdge() {
  const teeth = 28;
  const width = 336;
  const height = 10;
  const step = width / teeth;

  let d = `M 0 0 L ${width} 0 L ${width} 0 `;
  for (let i = teeth; i > 0; i--) {
    const xMid = (i - 0.5) * step;
    const xLeft = (i - 1) * step;
    d += `L ${xMid.toFixed(1)} ${height} L ${xLeft.toFixed(1)} 0 `;
  }
  d += 'Z';

  return (
    <Svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none">
      <Path d={d} fill="#FFFFFF" />
    </Svg>
  );
}

export function ReceiptScreen({ transactionId }: ReceiptScreenProps) {
  const { transactions, merchant } = useMonieCash();
  const [copiedRef, setCopiedRef] = useState(false);

  const tx = transactions.find((t) => t.id === transactionId);
  const barcode = useMemo(
    () => buildBarcodeBars(tx?.reference ?? 'MC0000000000'),
    [tx?.reference]
  );

  if (!tx) {
    return (
      <SafeAreaView style={styles.root}>
        <StatusBar style="dark" />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Reçu introuvable</Text>
          <Pressable onPress={() => router.back()} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Fermer</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const providerLabel =
    tx.provider === 'ORANGE_MONEY'
      ? 'ORANGE MONEY'
      : tx.provider === 'MTN_MOMO'
        ? 'MTN MOBILE MONEY'
        : 'MONIECASH';

  const txTypeLabel =
    tx.type === 'PAYMENT_IN'
      ? 'ENCAISSEMENT QR'
      : tx.type === 'WITHDRAWAL'
        ? 'RETRAIT'
        : tx.type === 'TRANSFER'
          ? 'TRANSFERT'
          : 'PAIEMENT FACTURE';

  const barcodeWidth =
    barcode.length > 0
      ? barcode[barcode.length - 1].x + barcode[barcode.length - 1].w
      : 200;

  const handleShare = async () => {
    await Share.share({
      message: [
        `REÇU DE PAIEMENT MONIECASH`,
        `${merchant.businessName.toUpperCase()} (${merchant.location})`,
        `ID Marchand : ${merchant.merchantCode}`,
        `Date : ${formatFullDate(tx.createdAt)}`,
        `--------------------------`,
        `Type : ${txTypeLabel}`,
        `Opérateur : ${providerLabel}`,
        `Client : ${tx.counterparty}`,
        `Montant : ${formatFCFA(tx.amount)}`,
        `Frais : ${formatFCFA(tx.fee)}`,
        `Net crédité : ${formatFCFA(tx.amount - tx.fee)}`,
        `Référence : ${tx.reference}`,
        `Statut : APPROUVÉ`,
      ].join('\n'),
    });
  };

  const handleCopyRef = () => {
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 1800);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={14}
          accessibilityLabel="Fermer"
          style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
          <X size={23} color="#0F172A" strokeWidth={2} />
        </Pressable>

        <Text style={styles.topTitle}>Reçu de paiement</Text>

        <Pressable
          onPress={handleShare}
          hitSlop={14}
          accessibilityLabel="Partager le reçu"
          style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
          <Share2 size={21} color="#0F172A" strokeWidth={1.9} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {/* Ticket papier réaliste (format étroit 80mm) */}
        <View style={styles.paperShadow}>
          <View style={styles.paperBody}>
            {/* En-tête commerçant façon TPE */}
            <View style={styles.merchantHeader}>
              <BrandLogo variant="dark" size="sm" />
              <Text style={styles.merchantName}>
                {merchant.businessName.toUpperCase()}
              </Text>
              <Text style={styles.merchantMeta}>
                {merchant.location.toUpperCase()} · {merchant.merchantCode}
              </Text>
              <Text style={styles.timestamp}>
                {formatFullDate(tx.createdAt)}
              </Text>
            </View>

            {/* Perforation ticket */}
            <View style={styles.cutRow}>
              <View style={[styles.notch, styles.notchLeft]} />
              <View style={styles.dashedLine} />
              <View style={[styles.notch, styles.notchRight]} />
            </View>

            {/* Montant + Tampon APPROUVÉ */}
            <View style={styles.amountSection}>
              <Text style={styles.amountValue}>{formatFCFA(tx.amount)}</Text>
              <View style={styles.stamp}>
                <Text style={styles.stampText}>APPROUVÉ</Text>
              </View>
            </View>

            <View style={styles.thinDashed} />

            {/* Détails essentiels (densité allégée) */}
            <View style={styles.rowsBlock}>
              <SlipRow label="OPÉRATION" value={txTypeLabel} />
              <SlipRow label="OPÉRATEUR" value={providerLabel} />
              <SlipRow label="CLIENT" value={tx.counterparty} />
              <SlipRow
                label="FRAIS"
                value={tx.fee > 0 ? `-${formatFCFA(tx.fee)}` : '0 FCFA'}
                mono
              />
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>NET CRÉDITÉ</Text>
                <Text style={styles.totalValue}>
                  {formatFCFA(tx.amount - tx.fee)}
                </Text>
              </View>
            </View>

            <View style={styles.thinDashed} />

            {/* Référence copiable */}
            <View style={styles.rowsBlock}>
              <View style={styles.slipRow}>
                <Text style={styles.slipLabel}>RÉFÉRENCE</Text>
                <Pressable
                  onPress={handleCopyRef}
                  hitSlop={8}
                  style={styles.refBtn}>
                  <Text style={styles.slipValueMono}>{tx.reference}</Text>
                  {copiedRef ? (
                    <Check size={13} color={Brand.growth} strokeWidth={2.5} />
                  ) : (
                    <Copy size={13} color="#64748B" strokeWidth={2} />
                  )}
                </Pressable>
              </View>
            </View>

            {/* Code-barres vectoriel de vérification */}
            <View style={styles.barcodeSection}>
              <Svg
                width="100%"
                height={34}
                viewBox={`0 0 ${barcodeWidth} 34`}
                preserveAspectRatio="none">
                {barcode.map((bar, idx) => (
                  <Rect
                    key={idx}
                    x={bar.x}
                    y={0}
                    width={bar.w}
                    height={34}
                    fill="#0F172A"
                  />
                ))}
              </Svg>
              <Text style={styles.barcodeText}>{tx.reference}</Text>
            </View>
          </View>

          {/* Bord inférieur dentelé façon ticket de caisse */}
          <SerratedEdge />
        </View>

        {/* Bouton Partager */}
        <Pressable
          onPress={handleShare}
          style={({ pressed }) => [
            styles.primaryBtn,
            { opacity: pressed ? 0.88 : 1 },
          ]}>
          <Share2 size={18} color="#FFFFFF" strokeWidth={2.1} />
          <Text style={styles.primaryBtnText}>Partager le reçu</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function SlipRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <View style={styles.slipRow}>
      <Text style={styles.slipLabel}>{label}</Text>
      <Text
        numberOfLines={1}
        style={mono ? styles.slipValueMono : styles.slipValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#ECEFF4',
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
    paddingHorizontal: Spacing.three,
    paddingTop: 4,
    paddingBottom: Spacing.four,
    justifyContent: 'space-between',
    gap: 22,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.four,
    gap: 16,
  },
  notFoundTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  paperShadow: {
    width: '100%',
    maxWidth: 316,
    alignSelf: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.09,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  paperBody: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    overflow: 'hidden',
  },
  merchantHeader: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 14,
    paddingHorizontal: 18,
    gap: 3,
  },
  merchantName: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginTop: 8,
  },
  merchantMeta: {
    color: '#64748B',
    fontSize: 11.5,
    fontFamily: MONO,
    letterSpacing: 0.3,
  },
  timestamp: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontFamily: MONO,
    marginTop: 2,
  },
  cutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 20,
    position: 'relative',
  },
  dashedLine: {
    flex: 1,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    marginHorizontal: 14,
  },
  notch: {
    width: 18,
    height: 18,
    borderRadius: Radius.full,
    backgroundColor: '#ECEFF4',
    position: 'absolute',
  },
  notchLeft: {
    left: -9,
  },
  notchRight: {
    right: -9,
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    gap: 6,
  },
  amountValue: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.7,
    fontVariant: ['tabular-nums'],
  },
  stamp: {
    borderWidth: 1.5,
    borderColor: Brand.growth,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    transform: [{ rotate: '-2.5deg' }],
    marginTop: 2,
  },
  stampText: {
    color: Brand.growth,
    fontSize: 11,
    fontFamily: MONO,
    fontWeight: '800',
    letterSpacing: 2,
  },
  thinDashed: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E2E8F0',
    marginHorizontal: 20,
  },
  rowsBlock: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    gap: 9,
  },
  slipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  slipLabel: {
    color: '#64748B',
    fontSize: 11.5,
    fontFamily: MONO,
    letterSpacing: 0.4,
  },
  slipValue: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  slipValueMono: {
    color: '#0F172A',
    fontSize: 12.5,
    fontFamily: MONO,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    marginTop: 2,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  totalLabel: {
    color: '#0F172A',
    fontSize: 12.5,
    fontFamily: MONO,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  totalValue: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  refBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  barcodeSection: {
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 10,
    paddingBottom: 16,
    gap: 6,
  },
  barcodeText: {
    color: '#334155',
    fontSize: 10.5,
    fontFamily: MONO,
    letterSpacing: 2,
  },
  primaryBtn: {
    height: 54,
    borderRadius: Radius.md,
    backgroundColor: Brand.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
});
