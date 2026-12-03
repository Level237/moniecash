import { router, Tabs } from 'expo-router';
import React, { type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import { QrActionIcon, TabIcon, type TabIconName } from './tab-icons';

type BottomTabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

const TAB_CONFIG: Record<string, { label: string; icon: TabIconName }> = {
  index: { label: 'Accueil', icon: 'home' },
  rewards: { label: 'Bonus', icon: 'rewards' },
  activity: { label: 'Activité', icon: 'activity' },
  profile: { label: 'Profil', icon: 'profile' },
};

const ACTIVE_COLOR = Brand.primary;
const INACTIVE_COLOR = '#94A3B8';

/**
 * Barre d'onglets fintech blanche (#FFFFFF) avec 4 onglets symétriques
 * et bouton central surélevé "Encaisser" (QR Code) accessible en 1 tap.
 */
export function MonieCashTabBar({
  state,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const routes = state.routes;

  const leftRoutes = routes.slice(0, 2);
  const rightRoutes = routes.slice(2, 4);

  const renderTab = (route: (typeof routes)[number], index: number) => {
    const isFocused = state.index === index;
    const config = TAB_CONFIG[route.name] ?? {
      label: route.name,
      icon: 'home' as TabIconName,
    };

    const onPress = () => {
      if (!isFocused) {
        navigateToTab(route.key);
      }
    };

    const color = isFocused ? ACTIVE_COLOR : INACTIVE_COLOR;

    return (
      <Pressable
        key={route.key}
        onPress={onPress}
        accessibilityRole="tab"
        accessibilityState={isFocused ? { selected: true } : {}}
        style={({ pressed }) => [
          styles.tabItem,
          { opacity: pressed ? 0.7 : 1 },
        ]}>
        {/* Micro-indicateur actif en haut de l'onglet */}
        <View
          style={[
            styles.activePill,
            { backgroundColor: isFocused ? ACTIVE_COLOR : 'transparent' },
          ]}
        />
        <TabIcon name={config.icon} color={color} focused={isFocused} />
        <Text
          numberOfLines={1}
          style={[
            styles.tabLabel,
            {
              color,
              fontWeight: isFocused ? '700' : '600',
            },
          ]}>
          {config.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}>
      <View style={styles.row}>
        {leftRoutes.map((route, idx) => renderTab(route, idx))}

        {/* Bouton central surélevé : Encaisser (QR Code) */}
        <View style={styles.centerSlot}>
          <Pressable
            onPress={() => router.push('/(modals)/collect')}
            accessibilityRole="button"
            accessibilityLabel="Encaisser par QR Code"
            style={({ pressed }) => [
              styles.qrButton,
              { transform: [{ scale: pressed ? 0.94 : 1 }] },
            ]}>
            <QrActionIcon color="#FFFFFF" />
          </Pressable>
          <Text style={styles.centerLabel}>Encaisser</Text>
        </View>

        {rightRoutes.map((route, idx) => renderTab(route, idx + 2))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 62,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingTop: 6,
  },
  activePill: {
    position: 'absolute',
    top: 0,
    width: 22,
    height: 3,
    borderBottomLeftRadius: Radius.full,
    borderBottomRightRadius: Radius.full,
  },
  tabLabel: {
    fontSize: 11,
    letterSpacing: 0.1,
  },
  centerSlot: {
    flex: 1.15,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },
  qrButton: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    marginBottom: 4,
    borderWidth: 3.5,
    borderColor: '#FFFFFF',
    shadowColor: Brand.primary,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  centerLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Brand.primary,
  },
});
