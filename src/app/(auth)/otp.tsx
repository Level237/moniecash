import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Input } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function OtpScreen() {
  const theme = useTheme();
  const { pendingPhone } = useMonieCash();
  const [code, setCode] = useState('1234');
  const [error, setError] = useState('');

  const handleVerify = () => {
    if (code.trim().length < 4) {
      setError('Entrez le code à 4 chiffres (démo : 1234).');
      return;
    }
    setError('');
    router.push('/(auth)/create-pin');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.inner}>
        <View style={styles.content}>
          <Pressable onPress={() => router.back()}>
            <Text style={[styles.back, { color: theme.primary }]}>← Retour</Text>
          </Pressable>
          <Text style={[styles.step, { color: theme.primary }]}>Étape 2 sur 4</Text>
          <Text style={[styles.title, { color: theme.text }]}>Vérification SMS</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Code envoyé au +237 {pendingPhone}. Pour le prototype, utilisez le code{' '}
            <Text style={{ fontWeight: '800', color: theme.text }}>1234</Text>.
          </Text>

          <View style={styles.form}>
            <Input
              label="Code de vérification (4 chiffres)"
              value={code}
              onChangeText={setCode}
              placeholder="1234"
              keyboardType="number-pad"
              maxLength={4}
              error={error}
            />
          </View>
        </View>

        <Button title="Valider le code" onPress={handleVerify} size="lg" />
      </View>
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
    marginTop: Spacing.two,
  },
  back: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: Spacing.two,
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
