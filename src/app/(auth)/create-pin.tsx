import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, PinPad } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function CreatePinScreen() {
  const theme = useTheme();
  const { setPin } = useMonieCash();
  const [pinValue, setPinValue] = useState('');

  const handleConfirm = () => {
    if (pinValue.length !== 4) return;
    setPin(pinValue);
    router.push('/(auth)/setup-business');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.inner}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={[styles.back, { color: theme.primary }]}>← Retour</Text>
          </Pressable>
          <Text style={[styles.step, { color: theme.primary }]}>Étape 3 sur 4</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Sécurisez votre compte
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Choisissez un code PIN à 4 chiffres pour protéger vos encaissements et retraits.
          </Text>
        </View>

        <PinPad value={pinValue} onChange={setPinValue} />

        <Button
          title="Continuer"
          onPress={handleConfirm}
          disabled={pinValue.length !== 4}
          size="lg"
        />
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
  header: {
    gap: 8,
  },
  back: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  step: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
});
