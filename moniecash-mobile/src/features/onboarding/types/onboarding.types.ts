import type { ImageSource } from 'expo-image';

export type OnboardingVisualKey = 'qr' | 'activity' | 'growth';
export type OnboardingForegroundLayout = 'bottom-cover' | 'center-contain';

export interface OnboardingSlideItem {
  id: string;
  visual?: OnboardingVisualKey;
  backgroundImage?: ImageSource;
  foregroundImage?: ImageSource;
  foregroundLayout?: OnboardingForegroundLayout;
  /** Décalage vertical optionnel en px (positif = descendre le sujet) */
  foregroundOffsetY?: number;
  eyebrow?: string;
  title: string;
  description: string;
  backgroundColor: string;
  /** Couleur RGB du voile dégradé bas d'écran (ex. [4, 50, 243]) */
  scrimRgb: readonly [number, number, number];
  /** Opacité maximale tout en bas de l'écran (0.65–0.78 pour garder de la transparence) */
  scrimMaxOpacity?: number;
  accentColor: string;
  headerTone: 'light' | 'dark';
}
