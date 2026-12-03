import { Redirect } from 'expo-router';

import { useMonieCash } from '@/store/moniecash-context';

export default function EntryScreen() {
  const { hasSeenOnboarding, isAuthenticated } = useMonieCash();

  if (!hasSeenOnboarding) {
    return <Redirect href="/(onboarding)" />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/phone" />;
  }

  return <Redirect href="/(tabs)" />;
}
