import { ArrowDownLeft, Gift, ShieldCheck } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand, Radius, Spacing } from '@/constants/theme';
import type { AppNotification } from '@/store/moniecash-context';

interface NotificationRowProps {
  item: AppNotification;
  showDivider?: boolean;
  onPress: () => void;
}

function formatRelativeTime(isoDate: string): string {
  const diffMin = Math.max(
    1,
    Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000)
  );
  if (diffMin < 60) return `${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Hier';
  return `${diffDays} j`;
}

function CategoryIcon({
  category,
  unread,
}: {
  category: AppNotification['category'];
  unread: boolean;
}) {
  const color = unread ? Brand.primary : '#475569';
  switch (category) {
    case 'PAYMENT':
      return <ArrowDownLeft size={19} color={color} strokeWidth={2} />;
    case 'REWARD':
      return <Gift size={18} color={color} strokeWidth={1.9} />;
    case 'SECURITY':
      return <ShieldCheck size={19} color={color} strokeWidth={1.9} />;
  }
}

export function NotificationRow({
  item,
  showDivider = true,
  onPress,
}: NotificationRowProps) {
  const unread = !item.read;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        unread && styles.rowUnread,
        showDivider && styles.rowDivider,
        { opacity: pressed ? 0.72 : 1 },
      ]}>
      <View style={[styles.iconBox, unread && styles.iconBoxUnread]}>
        <CategoryIcon category={item.category} unread={unread} />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text
            numberOfLines={1}
            style={[styles.title, unread && styles.titleUnread]}>
            {item.title}
          </Text>
          <View style={styles.metaRight}>
            <Text style={styles.time}>{formatRelativeTime(item.createdAt)}</Text>
            {unread ? <View style={styles.unreadDot} /> : null}
          </View>
        </View>

        <Text numberOfLines={2} style={styles.body}>
          {item.body}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  rowUnread: {
    backgroundColor: '#F7FAFF',
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  iconBoxUnread: {
    backgroundColor: '#E8EEFF',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    color: '#0F172A',
    fontSize: 14.5,
    fontWeight: '600',
  },
  titleUnread: {
    fontWeight: '700',
  },
  metaRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  time: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: Radius.full,
    backgroundColor: Brand.primary,
  },
  body: {
    color: '#64748B',
    fontSize: 13.5,
    lineHeight: 19,
  },
});
