import { router, type Href } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BellOff, ChevronLeft } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Radius, Spacing } from '@/constants/theme';
import {
  useMonieCash,
  type AppNotification,
  type NotificationCategory,
} from '@/store/moniecash-context';
import { NotificationRow } from '../components/notification-row';

type NotifFilter = 'ALL' | NotificationCategory;

function getDayGroup(isoDate: string): string {
  const d = new Date(isoDate);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const itemStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((todayStart - itemStart) / (24 * 3600 * 1000));

  if (diffDays === 0) return 'Aujourd’hui';
  if (diffDays === 1) return 'Hier';
  return 'Cette semaine';
}

export function NotificationsScreen() {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useMonieCash();

  const [filter, setFilter] = useState<NotifFilter>('ALL');

  const filtered = useMemo(() => {
    if (filter === 'ALL') return notifications;
    return notifications.filter((n) => n.category === filter);
  }, [notifications, filter]);

  const grouped = useMemo(() => {
    const map = new Map<string, AppNotification[]>();
    for (const item of filtered) {
      const key = getDayGroup(item.createdAt);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleOpenNotification = (item: AppNotification) => {
    markNotificationRead(item.id);
    if (item.targetRoute) {
      router.replace(item.targetRoute as Href);
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Top bar épurée */}
      <View style={styles.topBar}>
        <View style={styles.topLeft}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={14}
            accessibilityLabel="Retour"
            style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
            <ChevronLeft size={24} color="#0F172A" strokeWidth={2.2} />
          </Pressable>
          <Text style={styles.pageTitle}>Notifications</Text>
        </View>

        {unreadNotificationsCount > 0 ? (
          <Pressable
            onPress={markAllNotificationsRead}
            hitSlop={10}
            style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}>
            <Text style={styles.markAllText}>Tout lire</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Filtres sobres */}
      <View style={styles.filtersBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}>
          {(
            [
              { id: 'ALL', label: 'Toutes' },
              { id: 'PAYMENT', label: 'Paiements' },
              { id: 'REWARD', label: 'Bonus' },
              { id: 'SECURITY', label: 'Sécurité' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setFilter(tab.id)}
                style={[styles.filterPill, active && styles.filterPillActive]}>
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Liste groupée par jour */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {grouped.length === 0 ? (
          <View style={styles.empty}>
            <BellOff size={28} color="#CBD5E1" strokeWidth={1.8} />
            <Text style={styles.emptyTitle}>Aucune notification</Text>
            <Text style={styles.emptySub}>
              Vos alertes d’encaissement et de croissance apparaîtront ici.
            </Text>
          </View>
        ) : (
          grouped.map(([dayLabel, items]) => (
            <View key={dayLabel} style={styles.group}>
              <Text style={styles.groupLabel}>{dayLabel}</Text>
              {items.map((item, idx) => (
                <NotificationRow
                  key={item.id}
                  item={item}
                  showDivider={idx < items.length - 1}
                  onPress={() => handleOpenNotification(item)}
                />
              ))}
            </View>
          ))
        )}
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
    paddingVertical: 12,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pageTitle: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  markAllText: {
    color: Brand.primary,
    fontSize: 13.5,
    fontWeight: '700',
  },
  filtersBar: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 12,
  },
  filtersScroll: {
    paddingHorizontal: Spacing.three,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 13,
    paddingVertical: 6.5,
    borderRadius: Radius.full,
    backgroundColor: '#F1F5F9',
  },
  filterPillActive: {
    backgroundColor: '#0F172A',
  },
  filterText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Spacing.five,
  },
  group: {
    paddingTop: 16,
  },
  groupLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: Spacing.three,
    marginBottom: 6,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: 64,
    gap: 8,
  },
  emptyTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  emptySub: {
    color: '#94A3B8',
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
  },
});
