import { router } from 'expo-router';
import React from 'react';

import { PhoneAuthScreen } from '@/features/auth';
import { useMonieCash } from '@/store/moniecash-context';

export default function PhoneRoute() {
  const { setPendingPhone, isKnownPhone } = useMonieCash();

  const handleSubmitPhone = (cleanDigits: string) => {
    if (!isKnownPhone(cleanDigits)) {
      return 'Numéro de téléphone incorrect.';
    }
    setPendingPhone(cleanDigits);
    router.push('/(auth)/pin');
    return null;
  };

  return <PhoneAuthScreen onSubmitPhone={handleSubmitPhone} />;
}
