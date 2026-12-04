import { Brand } from '@/constants/theme';
import type { OnboardingSlideItem } from '../types/onboarding.types';

const BG_ONBOARDING_1 = require('@assets/bg-onboarding1.jpeg');
const FG_ONBOARDING_1 = require('@assets/onboarding1.png');
const BG_ONBOARDING_2 = require('@assets/bg-onboarding2.jpeg');
const FG_ONBOARDING_2 = require('@assets/onboarding2.png');
const BG_ONBOARDING_3 = require('@assets/bg-onboarding3.jpeg');
const FG_ONBOARDING_3 = require('@assets/onboarding3.png');

export const ONBOARDING_SLIDES: OnboardingSlideItem[] = [
  {
    id: 'welcome-moniecash',
    backgroundImage: BG_ONBOARDING_1,
    foregroundImage: FG_ONBOARDING_1,
    foregroundLayout: 'bottom-cover',
    foregroundOffsetY: 42,
    title: 'Bienvenue sur MonieCash',
    description:
      'Encaissez Orange Money et MTN MoMo avec un seul QR Code et faites grandir votre activité chaque jour.',
    backgroundColor: Brand.primary,
    scrimRgb: [4, 50, 243],
    scrimMaxOpacity: 0.86,
    accentColor: '#FFFFFF',
    headerTone: 'dark',
  },
  {
    id: 'activity-tracking',
    backgroundImage: BG_ONBOARDING_2,
    foregroundImage: FG_ONBOARDING_2,
    foregroundLayout: 'center-contain',
    title: 'Accélérez votre activité',
    description:
      'Suivez vos encaissements en temps réel, partagez vos reçus numériques et gardez une longueur d’avance.',
    backgroundColor: '#EFAA29',
    scrimRgb: [194, 118, 12],
    scrimMaxOpacity: 0.85,
    accentColor: '#FFFFFF',
    headerTone: 'light',
  },
  {
    id: 'growth-rewards',
    backgroundImage: BG_ONBOARDING_3,
    foregroundImage: FG_ONBOARDING_3,
    foregroundLayout: 'bottom-cover',
    foregroundOffsetY: 36,
    title: 'Débloquez vos récompenses',
    description:
      'Chaque encaissement vous rapporte des points de croissance : bonus en FCFA, frais réduits et accès au micro-crédit.',
    backgroundColor: '#CFD2FD',
    scrimRgb: [18, 86, 219],
    scrimMaxOpacity: 0.88,
    accentColor: '#FFFFFF',
    headerTone: 'dark',
  },
];
