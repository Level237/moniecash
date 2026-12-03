import { Tabs } from 'expo-router';
import React from 'react';

import { MonieCashTabBar } from '@/features/navigation';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <MonieCashTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="rewards" options={{ title: 'Bonus' }} />
      <Tabs.Screen name="activity" options={{ title: 'Activité' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
