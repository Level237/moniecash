import { Platform } from 'react-native';

export const Brand = {
  primary: '#0432F3',
  primaryDark: '#0222B8',
  primaryDeep: '#071A52',
  primaryNight: '#0A1128',
  primarySoft: '#E8EEFF',
  growth: '#00A86B',
  growthSoft: '#E6F7F0',
  reward: '#F59E0B',
  rewardSoft: '#FEF3C7',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  orangeMoney: '#FF6600',
  mtnMomo: '#FFCC00',
  mtnMomoText: '#1A1A1A',
} as const;

export const Colors = {
  light: {
    text: '#0F172A',
    textSecondary: '#64748B',
    background: '#F6F8FB',
    surface: '#FFFFFF',
    backgroundElement: '#EEF2F7',
    backgroundSelected: '#E2E8F0',
    border: '#E2E8F0',
    primary: Brand.primary,
    primarySoft: Brand.primarySoft,
    growth: Brand.growth,
    growthSoft: Brand.growthSoft,
    reward: Brand.reward,
    rewardSoft: Brand.rewardSoft,
    danger: Brand.danger,
    dangerSoft: Brand.dangerSoft,
  },
  dark: {
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    background: '#0B0F19',
    surface: '#141B2D',
    backgroundElement: '#1E293B',
    backgroundSelected: '#273449',
    border: '#1E293B',
    primary: '#3B82F6',
    primarySoft: 'rgba(59, 130, 246, 0.16)',
    growth: '#10B981',
    growthSoft: 'rgba(16, 185, 129, 0.16)',
    reward: '#FBBF24',
    rewardSoft: 'rgba(251, 191, 36, 0.16)',
    danger: '#F87171',
    dangerSoft: 'rgba(248, 113, 113, 0.16)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, serif',
    rounded: 'system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
