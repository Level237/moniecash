import { useLocalSearchParams } from 'expo-router';
import React from 'react';

import { ReceiptScreen } from '@/features/receipt';

export default function ReceiptModalRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ReceiptScreen transactionId={id} />;
}
