import { Bell, Eye, EyeOff } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { BrandLogo } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';

interface HomeHeaderProps {
  hideBalance: boolean;
  hasUnreadNotifications?: boolean;
  onPressLogo: () => void;
  onToggleHideBalance: () => void;
  onPressNotifications: () => void;
}

export function HomeHeader({
  hideBalance,
  hasUnreadNotifications = false,
  onPressLogo,
  onToggleHideBalance,
  onPressNotifications,
}: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPressLogo}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="MonieCash - Ouvrir le profil"
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
        <BrandLogo variant="white" size="sm" />
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          onPress={onToggleHideBalance}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={hideBalance ? 'Afficher le solde' : 'Masquer le solde'}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          {hideBalance ? (
            <EyeOff size={21} color="#FFFFFF" strokeWidth={1.9} />
          ) : (
            <Eye size={21} color="#FFFFFF" strokeWidth={1.9} />
          )}
        </Pressable>

        <Pressable
          onPress={onPressNotifications}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={({ pressed }) => [
            styles.bellBtn,
            { opacity: pressed ? 0.6 : 1 },
          ]}>
          <Bell size={21} color="#FFFFFF" strokeWidth={1.9} />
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
    paddingBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingRight: 2,
  },
  bellBtn: {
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
    backgroundColor: '#F59E0B',
    borderWidth: 1.5,
    borderColor: '#0432F3',
  },
});
