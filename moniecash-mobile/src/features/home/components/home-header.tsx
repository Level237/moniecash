import { Bell, ChevronDown, Headphones } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand, Radius, Spacing } from '@/constants/theme';

interface HomeHeaderProps {
  businessName: string;
  hasUnreadNotifications?: boolean;
  onPressAvatar: () => void;
  onPressSupport: () => void;
  onPressNotifications: () => void;
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'MC';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

/**
 * Header fixe minimaliste (style Revolut / Wise / Wave) :
 * - Aucun cercle bordé autour des icônes, aucune ligne de coupure lourde
 * - Avatar plein + nom de la boutique avec chevron discret (accès profil)
 * - Icônes nues à droite avec simple point de notification discret
 */
export function HomeHeader({
  businessName,
  hasUnreadNotifications = false,
  onPressAvatar,
  onPressSupport,
  onPressNotifications,
}: HomeHeaderProps) {
  const initials = getInitials(businessName);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPressAvatar}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Ouvrir le profil marchand"
        style={({ pressed }) => [
          styles.accountBtn,
          { opacity: pressed ? 0.72 : 1 },
        ]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <View style={styles.nameWrap}>
          <Text numberOfLines={1} style={styles.businessName}>
            {businessName}
          </Text>
          <ChevronDown size={16} color="#64748B" strokeWidth={2.2} />
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          onPress={onPressSupport}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Aide et support"
          style={({ pressed }) => [
            styles.iconHit,
            { opacity: pressed ? 0.55 : 1 },
          ]}>
          <Headphones size={22} color="#0F172A" strokeWidth={1.85} />
        </Pressable>

        <Pressable
          onPress={onPressNotifications}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={({ pressed }) => [
            styles.iconHit,
            { opacity: pressed ? 0.55 : 1 },
          ]}>
          <Bell size={22} color="#0F172A" strokeWidth={1.85} />
          {hasUnreadNotifications ? <View style={styles.unreadDot} /> : null}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  accountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    flexShrink: 1,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: Radius.full,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  nameWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 1,
  },
  businessName: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingRight: 2,
  },
  iconHit: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: 0,
    right: 1,
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Brand.primary,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
});
