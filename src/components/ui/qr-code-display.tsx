import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Radius, Spacing } from '@/constants/theme';
import { formatFCFA } from '@/utils/format';

interface QrCodeDisplayProps {
  value: string;
  businessName: string;
  merchantCode: string;
  amount?: number;
  size?: number;
}

const GRID_SIZE = 17;

function buildMatrix(seed: string): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 5 && c < 5;
    const inTopRight = r < 5 && c >= GRID_SIZE - 5;
    const inBottomLeft = r >= GRID_SIZE - 5 && c < 5;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderCell = (r: number, c: number) => {
    const lr = r >= GRID_SIZE - 5 ? r - (GRID_SIZE - 5) : r;
    const lc = c >= GRID_SIZE - 5 ? c - (GRID_SIZE - 5) : c;
    if (lr === 0 || lr === 4 || lc === 0 || lc === 4) return true;
    if (lr === 2 && lc === 2) return true;
    return false;
  };

  const matrix: boolean[][] = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      if (isFinder(r, c)) {
        row.push(finderCell(r, c));
      } else {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        row.push((hash >>> 0) % 2 === 0);
      }
    }
    matrix.push(row);
  }
  return matrix;
}

export function QrCodeDisplay({
  value,
  businessName,
  merchantCode,
  amount,
  size = 204,
}: QrCodeDisplayProps) {
  const matrix = useMemo(() => buildMatrix(value), [value]);
  const cellSize = Math.floor(size / GRID_SIZE);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.brand}>MonieCash</Text>
        <Text style={styles.merchant}>{businessName}</Text>
      </View>

      {amount && amount > 0 ? (
        <View style={styles.amountPill}>
          <Text style={styles.amountText}>{formatFCFA(amount)}</Text>
        </View>
      ) : null}

      <View style={[styles.qrFrame, { width: cellSize * GRID_SIZE + 16 }]}>
        {matrix.map((row, rIdx) => (
          <View key={rIdx} style={styles.row}>
            {row.map((filled, cIdx) => (
              <View
                key={cIdx}
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: filled ? '#0F172A' : '#FFFFFF',
                }}
              />
            ))}
          </View>
        ))}
      </View>

      <Text style={styles.code}>Code marchand : {merchantCode}</Text>

      <View style={styles.providers}>
        <View style={[styles.providerPill, { backgroundColor: Brand.orangeMoney }]}>
          <Text style={styles.omText}>Orange Money</Text>
        </View>
        <View style={[styles.providerPill, { backgroundColor: Brand.mtnMomo }]}>
          <Text style={styles.momoText}>MTN MoMo</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.four,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  header: {
    alignItems: 'center',
    gap: 2,
  },
  brand: {
    fontSize: 13,
    fontWeight: '800',
    color: Brand.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  merchant: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  amountPill: {
    backgroundColor: Brand.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  amountText: {
    fontSize: 16,
    fontWeight: '800',
    color: Brand.primary,
  },
  qrFrame: {
    padding: 8,
    borderRadius: Radius.md,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#0F172A',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  code: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  providers: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  providerPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  omText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  momoText: {
    color: Brand.mtnMomoText,
    fontSize: 11,
    fontWeight: '800',
  },
});
