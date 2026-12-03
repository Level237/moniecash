import { router } from 'expo-router';
import React from 'react';

import { PinScreen } from '@/features/auth';
import { useMonieCash } from '@/store/moniecash-context';

export default function LoginPinRoute() {
  const { pendingPhone, verifyLoginPin } = useMonieCash();

  const handleVerifyPin = (enteredPin: string) => {
    const ok = verifyLoginPin(pendingPhone, enteredPin);
    if (ok) {
      router.replace('/(tabs)');
    }
    return ok;
  };

  return (
    <PinScreen
      mode="login"
      phoneDigits={pendingPhone}
      onBack={() => router.back()}
      onVerifyPin={handleVerifyPin}
      onForgotPin={() => router.push('/(auth)/otp')}
    />
  );
}
