import { router } from 'expo-router';
import React from 'react';

import { OtpScreen } from '@/features/auth';
import { useMonieCash } from '@/store/moniecash-context';

export default function OtpRoute() {
  const { pendingPhone } = useMonieCash();

  return (
    <OtpScreen
      phoneDigits={pendingPhone}
      onBack={() => router.back()}
      onVerified={() => router.push('/(auth)/create-pin')}
    />
  );
}
