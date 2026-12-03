import {
  BarChart3,
  Gift,
  Home,
  QrCode,
  UserRound,
} from 'lucide-react-native';
import React from 'react';

export type TabIconName = 'home' | 'rewards' | 'activity' | 'profile';

interface IconProps {
  name: TabIconName;
  color: string;
  focused: boolean;
}

/**
 * Icônes vectorielles Lucide épurées (trait pur sans remplissage de fond) :
 * l'état actif se distingue uniquement par la couleur #0432F3 et l'épaisseur du trait.
 */
export function TabIcon({ name, color, focused }: IconProps) {
  const strokeWidth = focused ? 2.3 : 1.75;

  switch (name) {
    case 'home':
      return <Home size={22} color={color} strokeWidth={strokeWidth} />;
    case 'rewards':
      return <Gift size={22} color={color} strokeWidth={strokeWidth} />;
    case 'activity':
      return <BarChart3 size={22} color={color} strokeWidth={strokeWidth} />;
    case 'profile':
      return <UserRound size={22} color={color} strokeWidth={strokeWidth} />;
  }
}

export function QrActionIcon({ color = '#FFFFFF' }: { color?: string }) {
  return <QrCode size={25} color={color} strokeWidth={2.2} />;
}
