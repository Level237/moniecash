import { router } from 'expo-router';
import React from 'react';

import { PinScreen } from '@/features/auth';
import { useMonieCash } from '@/store/moniecash-context';

export default function CreatePinRoute() {
  const { pendingPhone, setPin } = useMonieCash();

  const handleCreatePin = (nextPin: string) => {
    setPin(nextPin);
    router.push('/(auth)/setup-business');
  };

  return (
    <PinScreen
      mode="create"
      phoneDigits={pendingPhone}
      onBack={() => router.back()}
      onCreatePin={handleCreatePin}
    />
  );
}
