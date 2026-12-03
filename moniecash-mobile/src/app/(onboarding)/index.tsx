import { router } from 'expo-router';
import React from 'react';

import { OnboardingScreen } from '@/features/onboarding';
import { useMonieCash } from '@/store/moniecash-context';

export default function OnboardingRoute() {
  const { completeOnboarding } = useMonieCash();

  const handleComplete = () => {
    completeOnboarding();
    router.replace('/(auth)/phone');
  };

  return <OnboardingScreen onComplete={handleComplete} />;
}
