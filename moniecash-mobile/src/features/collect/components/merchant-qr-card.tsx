import { Image } from 'expo-image';
import { Check, Copy } from 'lucide-react-native';
import QRCode from 'qrcode';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Brand, Radius } from '@/constants/theme';
import { formatFCFA } from '@/utils/format';

const LOGO_DARK = require('@assets/logo-dark.png');

interface MerchantQrCardProps {
  value: string;
  businessName: string;
  merchantCode: string;
  amount?: number;
  note?: string;
}

const QR_SIZE = 252;

/**
 * Génère un vrai QR Code ISO/IEC 18004 scannable avec correction d'erreur niveau H (30%),
 * permettant d'intégrer le logo MonieCash au centre tout en restant lisible par n'importe quelle caméra.
 */
function buildRealQrPath(value: string): { path: string; moduleCount: number } {
  const qr = QRCode.create(value, { errorCorrectionLevel: 'H' });
  const count = qr.modules.size;
  const data = qr.modules.data;
  const cell = QR_SIZE / count;

  // Petite zone centrale (~22% de la largeur, ~12% de la hauteur) largement couverte par ECC niveau H (30%)
  const halfH = Math.floor(count * 0.085);
  const halfW = Math.floor(count * 0.24);
  const center = Math.floor(count / 2);

  let d = '';
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!data[r * count + c]) continue;

      // Dégager proprement la zone centrale pour le logo MonieCash
      if (
        r >= center - halfH &&
        r <= center + halfH &&
        c >= center - halfW &&
        c <= center + halfW
      ) {
        continue;
      }

      const x = (c * cell).toFixed(2);
      const y = (r * cell).toFixed(2);
      const s = (cell + 0.15).toFixed(2); // léger chevauchement 0.15px pour éviter les micro-fentes anti-aliasing
      d += `M${x} ${y}h${s}v${s}h-${s}Z`;
    }
  }

  return { path: d, moduleCount: count };
}

export function MerchantQrCard({
  value,
  businessName,
  merchantCode,
  amount,
  note,
}: MerchantQrCardProps) {
  const [copied, setCopied] = useState(false);
  const { path } = useMemo(() => buildRealQrPath(value), [value]);

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <View style={styles.container}>
      {/* Identité boutique */}
      <View style={styles.identity}>
        <Text style={styles.businessName}>{businessName}</Text>

        <Pressable
          onPress={handleCopyCode}
          hitSlop={8}
          style={({ pressed }) => [
            styles.codeBtn,
            { opacity: pressed ? 0.65 : 1 },
          ]}>
          <Text style={styles.codeText}>{merchantCode}</Text>
          {copied ? (
            <Check size={14} color={Brand.growth} strokeWidth={2.4} />
          ) : (
            <Copy size={14} color="#64748B" strokeWidth={2} />
          )}
        </Pressable>
      </View>

      {/* Montant si mode Montant fixe */}
      {amount && amount > 0 ? (
        <View style={styles.amountWrap}>
          <Text style={styles.amountValue}>{formatFCFA(amount)}</Text>
          {note ? <Text style={styles.amountNote}>{note}</Text> : null}
        </View>
      ) : null}

      {/* Vrai QR Code posé directement sur la page blanche (sans carte autour) */}
      <View style={styles.qrStage}>
        <Svg width={QR_SIZE} height={QR_SIZE} viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}>
          <Path d={path} fill="#0F172A" />
        </Svg>

        {/* Logo MonieCash centré sur fond blanc pur */}
        <View style={styles.centerLogoWrap}>
          <View style={styles.logoCrop}>
            <Image
              source={LOGO_DARK}
              style={styles.logoImg}
              contentFit="contain"
            />
          </View>
        </View>
      </View>

      <Text style={styles.caption}>
        Compatible Orange Money et MTN Mobile Money
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 18,
    paddingVertical: 8,
  },
  identity: {
    alignItems: 'center',
    gap: 6,
  },
  businessName: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  codeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: '#F8FAFC',
  },
  codeText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    fontVariant: ['tabular-nums'],
  },
  amountWrap: {
    alignItems: 'center',
    gap: 2,
  },
  amountValue: {
    color: Brand.primary,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    fontVariant: ['tabular-nums'],
  },
  amountNote: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
  },
  qrStage: {
    position: 'relative',
    width: QR_SIZE,
    height: QR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  centerLogoWrap: {
    position: 'absolute',
    width: 112,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCrop: {
    width: 96,
    height: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImg: {
    width: 114,
    height: 114,
  },
  caption: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
});
