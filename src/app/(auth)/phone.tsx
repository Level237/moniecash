import { router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Input } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function PhoneScreen() {
  const theme = useTheme();
  const { pendingPhone, setPendingPhone } = useMonieCash();
  const [phone, setPhone] = useState(pendingPhone);
  const [error, setError] = useState('');

  const handleContinue = () => {
    const cleaned = phone.replace(/\s+/g, '');
    if (cleaned.length < 9) {
      setError('Entrez un numéro camerounais valide à 9 chiffres (ex. 699123456).');
      return;
    }
    setError('');
    setPendingPhone(cleaned);
    router.push('/(auth)/otp');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}>
        <View style={styles.content}>
          <Text style={[styles.step, { color: theme.primary }]}>Étape 1 sur 4</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Créez votre compte MonieCash
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Indiquez votre numéro de téléphone pour recevoir un code de vérification SMS.
          </Text>

          <View style={styles.form}>
            <Input
              label="Numéro de téléphone"
              value={phone}
              onChangeText={setPhone}
              prefix="+237"
              placeholder="699 12 34 56"
              keyboardType="phone-pad"
              maxLength={12}
              error={error}
            />
          </View>
        </View>

        <Button title="Recevoir le code SMS" onPress={handleContinue} size="lg" />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    padding: Spacing.four,
    justifyContent: 'space-between',
  },
  content: {
    gap: 10,
    marginTop: Spacing.four,
  },
  step: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    marginTop: Spacing.four,
  },
});
