import { CalendarDays, Download } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Skeleton } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { formatFCFA } from '@/utils/format';

export type ActivityPeriod = 'DAY' | 'WEEK' | 'MONTH';

interface ActivityHeroProps {
  period: ActivityPeriod;
  onChangePeriod: (period: ActivityPeriod) => void;
  totalCollected: number;
  countCollected: number;
  dailyBars: { label: string; value: number; isToday?: boolean }[];
  isLoading?: boolean;
  onPressCalendar: () => void;
  onExport: () => void;
}

function formatNumber(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function ActivityHero({
  period,
  onChangePeriod,
  totalCollected,
  countCollected,
  dailyBars,
  isLoading = false,
  onPressCalendar,
  onExport,
}: ActivityHeroProps) {
  const average =
    countCollected > 0 ? Math.round(totalCollected / countCollected) : 0;
  const maxBar = Math.max(1, ...dailyBars.map((b) => b.value));

  return (
    <View style={styles.container}>
      {/* Top bar : titre + export relevé */}
      <View style={styles.topRow}>
        <Text style={styles.pageTitle}>Activité</Text>
        <Pressable
          onPress={onExport}
          hitSlop={12}
          accessibilityLabel="Exporter le relevé"
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <Download size={21} color="#FFFFFF" strokeWidth={1.9} />
        </Pressable>
      </View>

      {/* Sélecteur de période */}
      <View style={styles.segment}>
        {(
          [
            { id: 'DAY', label: 'Jour' },
            { id: 'WEEK', label: 'Semaine' },
            { id: 'MONTH', label: 'Mois' },
          ] as const
        ).map((tab) => {
          const active = period === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onChangePeriod(tab.id)}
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

      {/* Total encaissé centré */}
      <View style={styles.metricBlock}>
        <Text style={styles.metricLabel}>Total encaissé</Text>
        {isLoading ? (
          <View style={styles.metricSkeleton}>
            <Skeleton width={186} height={38} borderRadius={10} tone="on-blue" />
            <Skeleton width={150} height={14} borderRadius={6} tone="on-blue" />
          </View>
        ) : (
          <>
            <View style={styles.amountRow}>
              <Text style={styles.amountNumber}>{formatNumber(totalCollected)}</Text>
              <Text style={styles.currency}>FCFA</Text>
            </View>
            <Text style={styles.metricSub}>
              {countCollected} encaissement{countCollected > 1 ? 's' : ''}
              {average > 0 ? `  •  Moy. ${formatFCFA(average)}` : ''}
            </Text>
          </>
        )}
      </View>

      {/* Mini graphique hebdomadaire cliquable → ouvre le calendrier GitHub */}
      <Pressable
        onPress={onPressCalendar}
        accessibilityRole="button"
        accessibilityLabel="Ouvrir le calendrier d'activité"
        style={({ pressed }) => [
          styles.chartCard,
          { opacity: pressed ? 0.92 : 1 },
        ]}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>7 derniers jours</Text>
          <View style={styles.calendarHint}>
            <CalendarDays size={13} color={Brand.primary} strokeWidth={2.2} />
            <Text style={styles.calendarHintText}>Calendrier</Text>
          </View>
        </View>

        <View style={styles.chartBars}>
          {dailyBars.map((bar, idx) => {
            const pct = Math.max(10, Math.round((bar.value / maxBar) * 100));
            return (
              <View key={idx} style={styles.barCol}>
                {isLoading ? (
                  <Skeleton width={14} height={54} borderRadius={8} />
                ) : (
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: `${pct}%`,
                          backgroundColor: bar.isToday
                            ? Brand.primary
                            : 'rgba(4, 50, 243, 0.28)',
                        },
                      ]}
                    />
                  </View>
                )}
                <Text
                  style={[
                    styles.barLabel,
                    bar.isToday && styles.barLabelActive,
                  ]}>
                  {bar.label}
                </Text>
              </View>
            );
          })}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.three,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: Radius.full,
    padding: 3.5,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 7.5,
    borderRadius: Radius.full,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#0F172A',
    fontWeight: '700',
  },
  metricBlock: {
    alignItems: 'center',
    gap: 4,
  },
  metricSkeleton: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  metricLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    fontWeight: '500',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  amountNumber: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  currency: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 17,
    fontWeight: '700',
  },
  metricSub: {
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: 12.5,
    fontWeight: '500',
  },
  chartCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartTitle: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },
  calendarHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  calendarHintText: {
    color: Brand.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 76,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  barTrack: {
    width: 14,
    height: 54,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(15, 23, 42, 0.06)',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: Radius.full,
  },
  barLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  barLabelActive: {
    color: Brand.primary,
    fontWeight: '800',
  },
});
