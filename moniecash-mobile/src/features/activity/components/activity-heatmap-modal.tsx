import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, ChevronRight, Flame, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Radius, Spacing } from '@/constants/theme';
import type { Transaction } from '@/store/moniecash-context';
import { formatFCFA } from '@/utils/format';

export type HeatmapRange = 'WEEK' | 'MONTH' | 'YEAR';

interface DayCell {
  key: string;
  date: Date;
  amount: number;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ActivityHeatmapModalProps {
  visible: boolean;
  transactions: Transaction[];
  onClose: () => void;
}

const HERO_SKY_GRADIENT =
  'linear-gradient(180deg, #0432F3 0%, #1E5EFF 50%, #60A5FA 100%)';

const INTENSITY_COLORS = [
  '#F1F5F9', // 0 : aucune vente
  '#DBEAFE', // 1 : faible
  '#93C5FD', // 2 : moyen
  '#2563EB', // 3 : élevé
  Brand.primary, // 4 : pic
] as const;

const WEEKDAYS_SHORT = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const WEEKDAYS_LONG = [
  'Dimanche',
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
];
const MONTHS_SHORT = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Aoû',
  'Sep',
  'Oct',
  'Nov',
  'Déc',
];
const MONTHS_LONG = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLevel(amount: number): 0 | 1 | 2 | 3 | 4 {
  if (amount <= 0) return 0;
  if (amount < 10000) return 1;
  if (amount < 25000) return 2;
  if (amount < 45000) return 3;
  return 4;
}

function formatCompact(amount: number): string {
  if (amount <= 0) return '—';
  if (amount >= 1000) return `${Math.round(amount / 1000)}k`;
  return String(amount);
}

function formatNumber(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function formatReadableDate(d: Date): string {
  const wd = WEEKDAYS_LONG[d.getDay()];
  const day = d.getDate();
  const month = MONTHS_LONG[d.getMonth()];
  return `${wd} ${day} ${month}`;
}

function buildActivityMap(
  transactions: Transaction[]
): Map<string, { amount: number; count: number }> {
  const map = new Map<string, { amount: number; count: number }>();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let offset = 5; offset <= 210; offset++) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const seed =
      (d.getFullYear() * 37 + (d.getMonth() + 1) * 101 + d.getDate() * 53) % 100;
    const isSunday = d.getDay() === 0;
    if ((isSunday && seed < 50) || (!isSunday && seed < 20)) continue;

    const count = (seed % 5) + 1;
    const amount = count * (4500 + (seed % 7) * 2000);
    map.set(dateKey(d), { amount, count });
  }

  for (const tx of transactions) {
    if (tx.type !== 'PAYMENT_IN') continue;
    const d = new Date(tx.createdAt);
    const key = dateKey(d);
    const prev = map.get(key) ?? { amount: 0, count: 0 };
    map.set(key, {
      amount: prev.amount + tx.amount,
      count: prev.count + 1,
    });
  }

  return map;
}

export function ActivityHeatmapModal({
  visible,
  transactions,
  onClose,
}: ActivityHeatmapModalProps) {
  const [range, setRange] = useState<HeatmapRange>('MONTH');
  const [monthOffset, setMonthOffset] = useState(0); // 0 = mois courant, -1 = mois précédent...
  const [selectedKey, setSelectedKey] = useState<string>(() => dateKey(new Date()));

  const activityMap = useMemo(() => buildActivityMap(transactions), [transactions]);

  const viewedMonthDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  }, [monthOffset]);

  const cells = useMemo<DayCell[]>(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (range === 'WEEK') {
      const dayOfWeek = (today.getDay() + 6) % 7;
      const monday = new Date(today);
      monday.setDate(today.getDate() - dayOfWeek);

      return Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const key = dateKey(d);
        const entry = activityMap.get(key) ?? { amount: 0, count: 0 };
        return {
          key,
          date: d,
          amount: entry.amount,
          count: entry.count,
          level: getLevel(entry.amount),
        };
      });
    }

    if (range === 'MONTH') {
      const year = viewedMonthDate.getFullYear();
      const month = viewedMonthDate.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      return Array.from({ length: daysInMonth }).map((_, i) => {
        const d = new Date(year, month, i + 1);
        const key = dateKey(d);
        const isFuture = d.getTime() > today.getTime();
        const entry = isFuture
          ? { amount: 0, count: 0 }
          : (activityMap.get(key) ?? { amount: 0, count: 0 });
        return {
          key,
          date: d,
          amount: entry.amount,
          count: entry.count,
          level: getLevel(entry.amount),
        };
      });
    }

    // YEAR : 26 dernières semaines (7 lignes x 26 colonnes façon GitHub)
    const totalDays = 26 * 7;
    const dayOfWeek = (today.getDay() + 6) % 7;
    const endSunday = new Date(today);
    endSunday.setDate(today.getDate() + (6 - dayOfWeek));

    const startDate = new Date(endSunday);
    startDate.setDate(endSunday.getDate() - (totalDays - 1));

    return Array.from({ length: totalDays }).map((_, i) => {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const key = dateKey(d);
      const isFuture = d.getTime() > today.getTime();
      const entry = isFuture
        ? { amount: 0, count: 0 }
        : (activityMap.get(key) ?? { amount: 0, count: 0 });
      return {
        key,
        date: d,
        amount: entry.amount,
        count: entry.count,
        level: getLevel(entry.amount),
      };
    });
  }, [range, viewedMonthDate, activityMap]);

  const stats = useMemo(() => {
    let activeDays = 0;
    let totalAmount = 0;
    let bestCell: DayCell | null = null;

    for (const c of cells) {
      if (c.count > 0) {
        activeDays += 1;
        totalAmount += c.amount;
        if (!bestCell || c.amount > bestCell.amount) {
          bestCell = c;
        }
      }
    }

    // Série en cours
    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = dateKey(today);
    for (let i = 0; i < 60; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const entry = activityMap.get(dateKey(d));
      if (entry && entry.count > 0) {
        currentStreak += 1;
      } else if (dateKey(d) !== todayKey) {
        break;
      }
    }

    return { activeDays, totalAmount, currentStreak, bestCell };
  }, [cells, activityMap]);

  const selectedCell = useMemo(() => {
    const found = cells.find((c) => c.key === selectedKey);
    if (found) return found;
    // Sinon dernier jour actif ou dernier jour de la période
    for (let i = cells.length - 1; i >= 0; i--) {
      if (cells[i].count > 0) return cells[i];
    }
    return cells[cells.length - 1];
  }, [cells, selectedKey]);

  const monthLeadingEmpty = useMemo(() => {
    if (range !== 'MONTH' || cells.length === 0) return 0;
    return (cells[0].date.getDay() + 6) % 7;
  }, [range, cells]);

  const yearWeeks = useMemo(() => {
    if (range !== 'YEAR') return [];
    const cols: DayCell[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      cols.push(cells.slice(i, i + 7));
    }
    return cols;
  }, [range, cells]);

  const monthTitle = `${MONTHS_LONG[viewedMonthDate.getMonth()].replace(/^./, (c) =>
    c.toUpperCase()
  )} ${viewedMonthDate.getFullYear()}`;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <View style={[styles.root, { backgroundImage: HERO_SKY_GRADIENT }]}>
        <StatusBar style="light" />

        <SafeAreaView edges={['top']} style={styles.safeTop}>
          {/* Top bar fixe sur fond bleu */}
          <View style={styles.topBar}>
            <Text style={styles.pageTitle}>Calendrier</Text>
            <Pressable
              onPress={onClose}
              hitSlop={14}
              accessibilityLabel="Fermer le calendrier"
              style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
              <X size={23} color="#FFFFFF" strokeWidth={2.1} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}>
            {/* Hero bleu : Sélecteur + Total + Carte givrée du jour sélectionné */}
            <View style={styles.heroBlock}>
              <View style={styles.segment}>
                {(
                  [
                    { id: 'WEEK', label: 'Semaine' },
                    { id: 'MONTH', label: 'Mois' },
                    { id: 'YEAR', label: 'Année' },
                  ] as const
                ).map((tab) => {
                  const active = range === tab.id;
                  return (
                    <Pressable
                      key={tab.id}
                      onPress={() => setRange(tab.id)}
                      style={[
                        styles.segmentBtn,
                        active && styles.segmentBtnActive,
                      ]}>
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

              <View style={styles.summaryCenter}>
                <View style={styles.totalRow}>
                  <Text style={styles.totalNumber}>
                    {formatNumber(stats.totalAmount)}
                  </Text>
                  <Text style={styles.totalCurrency}>FCFA</Text>
                </View>

                <View style={styles.streakRow}>
                  <Text style={styles.summarySub}>
                    {stats.activeDays} jours actifs
                  </Text>
                  <Text style={styles.summaryDot}>·</Text>
                  <Flame size={14} color="#FDE047" strokeWidth={2.2} />
                  <Text style={styles.summarySub}>
                    Série {stats.currentStreak} j
                  </Text>
                </View>
              </View>

              {/* Carte givrée du jour sélectionné */}
              {selectedCell ? (
                <View style={styles.glassInspector}>
                  <View style={styles.inspectorLeft}>
                    <Text style={styles.inspectorDate}>
                      {formatReadableDate(selectedCell.date)}
                    </Text>
                    <Text style={styles.inspectorSub}>
                      {selectedCell.count > 0
                        ? `${selectedCell.count} encaissement${selectedCell.count > 1 ? 's' : ''}`
                        : 'Aucune vente enregistrée'}
                    </Text>
                  </View>
                  <Text style={styles.inspectorAmount}>
                    {formatFCFA(selectedCell.amount)}
                  </Text>
                </View>
              ) : null}
            </View>

            {/* Feuille blanche arrondie : Grille calendrier directement sur fond blanc */}
            <View style={styles.whiteSheet}>
              {range === 'WEEK' ? (
                <View style={styles.weekSection}>
                  <Text style={styles.sheetHeading}>Semaine en cours</Text>
                  <View style={styles.weekGrid}>
                    {cells.map((cell, idx) => {
                      const isSelected = selectedCell?.key === cell.key;
                      const darkText = cell.level < 3;
                      return (
                        <Pressable
                          key={cell.key}
                          onPress={() => setSelectedKey(cell.key)}
                          style={styles.weekCol}>
                          <Text style={styles.weekdayLabel}>
                            {WEEKDAYS_SHORT[idx]}
                          </Text>
                          <View
                            style={[
                              styles.weekTile,
                              {
                                backgroundColor: INTENSITY_COLORS[cell.level],
                                borderColor: isSelected
                                  ? '#0F172A'
                                  : 'transparent',
                              },
                            ]}>
                            <Text
                              style={[
                                styles.weekNum,
                                { color: darkText ? '#0F172A' : '#FFFFFF' },
                              ]}>
                              {cell.date.getDate()}
                            </Text>
                          </View>
                          <Text style={styles.weekAmount}>
                            {formatCompact(cell.amount)}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              ) : null}

              {range === 'MONTH' ? (
                <View style={styles.monthSection}>
                  <View style={styles.monthNav}>
                    <Pressable
                      onPress={() => setMonthOffset((m) => m - 1)}
                      hitSlop={12}
                      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
                      <ChevronLeft size={20} color="#0F172A" strokeWidth={2.2} />
                    </Pressable>
                    <Text style={styles.sheetHeading}>{monthTitle}</Text>
                    <Pressable
                      disabled={monthOffset >= 0}
                      onPress={() => setMonthOffset((m) => Math.min(0, m + 1))}
                      hitSlop={12}
                      style={({ pressed }) => ({
                        opacity: monthOffset >= 0 ? 0.25 : pressed ? 0.5 : 1,
                      })}>
                      <ChevronRight size={20} color="#0F172A" strokeWidth={2.2} />
                    </Pressable>
                  </View>

                  <View style={styles.monthDaysHeader}>
                    {WEEKDAYS_SHORT.map((d, i) => (
                      <Text key={i} style={styles.monthDayLabel}>
                        {d}
                      </Text>
                    ))}
                  </View>

                  <View style={styles.monthGrid}>
                    {Array.from({ length: monthLeadingEmpty }).map((_, i) => (
                      <View key={`empty-${i}`} style={styles.monthSlot} />
                    ))}

                    {cells.map((cell) => {
                      const isSelected = selectedCell?.key === cell.key;
                      const darkText = cell.level < 3;
                      return (
                        <Pressable
                          key={cell.key}
                          onPress={() => setSelectedKey(cell.key)}
                          style={styles.monthSlot}>
                          <View
                            style={[
                              styles.monthTile,
                              {
                                backgroundColor: INTENSITY_COLORS[cell.level],
                                borderColor: isSelected
                                  ? '#0F172A'
                                  : 'transparent',
                              },
                            ]}>
                            <Text
                              style={[
                                styles.monthNum,
                                { color: darkText ? '#334155' : '#FFFFFF' },
                              ]}>
                              {cell.date.getDate()}
                            </Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              ) : null}

              {range === 'YEAR' ? (
                <View style={styles.yearSection}>
                  <Text style={styles.sheetHeading}>6 derniers mois</Text>

                  <View style={styles.yearRow}>
                    <View style={styles.yearDayCol}>
                      <Text style={styles.yearDayText}>L</Text>
                      <Text style={styles.yearDayText} />
                      <Text style={styles.yearDayText}>M</Text>
                      <Text style={styles.yearDayText} />
                      <Text style={styles.yearDayText}>V</Text>
                      <Text style={styles.yearDayText} />
                      <Text style={styles.yearDayText}>D</Text>
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.yearScroll}>
                      {yearWeeks.map((week, wIdx) => {
                        const firstDay = week[0]?.date;
                        const prevFirst = yearWeeks[wIdx - 1]?.[0]?.date;
                        const showMonth =
                          wIdx === 0 ||
                          (firstDay &&
                            prevFirst &&
                            firstDay.getMonth() !== prevFirst.getMonth());

                        return (
                          <View key={wIdx} style={styles.yearWeekCol}>
                            <Text style={styles.yearMonthText}>
                              {showMonth && firstDay
                                ? MONTHS_SHORT[firstDay.getMonth()]
                                : ''}
                            </Text>
                            {week.map((cell) => {
                              const isSelected = selectedCell?.key === cell.key;
                              return (
                                <Pressable
                                  key={cell.key}
                                  onPress={() => setSelectedKey(cell.key)}
                                  style={[
                                    styles.yearCell,
                                    {
                                      backgroundColor:
                                        INTENSITY_COLORS[cell.level],
                                      borderColor: isSelected
                                        ? '#0F172A'
                                        : 'transparent',
                                    },
                                  ]}
                                />
                              );
                            })}
                          </View>
                        );
                      })}
                    </ScrollView>
                  </View>
                </View>
              ) : null}

              {/* Légende GitHub */}
              <View style={styles.legendRow}>
                <Text style={styles.legendText}>Moins</Text>
                <View style={styles.legendSwatches}>
                  {INTENSITY_COLORS.map((color, idx) => (
                    <View
                      key={idx}
                      style={[styles.legendBox, { backgroundColor: color }]}
                    />
                  ))}
                </View>
                <Text style={styles.legendText}>Plus</Text>
              </View>

              {/* Meilleure journée de la période */}
              {stats.bestCell ? (
                <View style={styles.bestRow}>
                  <Text style={styles.bestLabel}>Meilleure journée</Text>
                  <Text style={styles.bestValue}>
                    {formatReadableDate(stats.bestCell.date)} ·{' '}
                    {formatFCFA(stats.bestCell.amount)}
                  </Text>
                </View>
              ) : null}
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingTop: 12,
    paddingBottom: 10,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroBlock: {
    paddingHorizontal: Spacing.three,
    paddingTop: 6,
    paddingBottom: 22,
    gap: 18,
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
  summaryCenter: {
    alignItems: 'center',
    gap: 6,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  totalNumber: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.9,
    fontVariant: ['tabular-nums'],
  },
  totalCurrency: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 16,
    fontWeight: '700',
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summarySub: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 13,
    fontWeight: '600',
  },
  summaryDot: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 14,
  },
  glassInspector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
  },
  inspectorLeft: {
    gap: 2,
  },
  inspectorDate: {
    color: '#0F172A',
    fontSize: 14.5,
    fontWeight: '700',
  },
  inspectorSub: {
    color: '#64748B',
    fontSize: 12.5,
    fontWeight: '500',
  },
  inspectorAmount: {
    color: Brand.primary,
    fontSize: 16,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.three,
    paddingTop: 22,
    paddingBottom: Spacing.five,
    gap: 20,
  },
  sheetHeading: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  // Semaine
  weekSection: {
    gap: 16,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  weekCol: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
  },
  weekdayLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  weekTile: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekNum: {
    fontSize: 14,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  weekAmount: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  // Mois
  monthSection: {
    gap: 12,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  monthDaysHeader: {
    flexDirection: 'row',
    marginTop: 2,
  },
  monthDayLabel: {
    flex: 1,
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  monthSlot: {
    width: '14.2857%',
    padding: 3.5,
  },
  monthTile: {
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthNum: {
    fontSize: 13,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  // Année (GitHub)
  yearSection: {
    gap: 14,
  },
  yearRow: {
    flexDirection: 'row',
    gap: 8,
  },
  yearDayCol: {
    paddingTop: 20,
    justifyContent: 'space-between',
    height: 128,
  },
  yearDayText: {
    color: '#94A3B8',
    fontSize: 10.5,
    fontWeight: '600',
    height: 13,
    lineHeight: 13,
  },
  yearScroll: {
    gap: 4.5,
    paddingRight: 8,
  },
  yearWeekCol: {
    gap: 4.5,
  },
  yearMonthText: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '700',
    height: 15,
  },
  yearCell: {
    width: 13,
    height: 13,
    borderRadius: 3.5,
    borderWidth: 1.3,
  },
  // Légende
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  legendSwatches: {
    flexDirection: 'row',
    gap: 4,
  },
  legendBox: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  legendText: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '600',
  },
  // Meilleure journée
  bestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  bestLabel: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
  },
  bestValue: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
