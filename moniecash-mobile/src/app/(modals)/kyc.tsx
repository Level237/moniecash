import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Button, Card, Input } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function KycModalScreen() {
  const theme = useTheme();
  const { merchant, submitKyc } = useMonieCash();
  const [cniNumber, setCniNumber] = useState('');
  const [hasFrontPhoto, setHasFrontPhoto] = useState(false);
  const [hasBackPhoto, setHasBackPhoto] = useState(false);

  const canSubmit = cniNumber.trim().length >= 6 && hasFrontPhoto && hasBackPhoto;

  const handleSubmit = () => {
    submitKyc(cniNumber);
    Alert.alert(
      'Identité vérifiée !',
      'Votre CNI a été validée. Vous pouvez désormais activer les offres de crédit et d’épargne MonieCash.',
      [{ text: 'Parfait', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Vérification CNI (KYC)</Text>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={[styles.close, { color: theme.primary }]}>Fermer</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.card}>
          <Badge
            label={merchant.kycStatus === 'VERIFIED' ? 'Déjà vérifié' : 'Requis pour le crédit'}
            variant={merchant.kycStatus === 'VERIFIED' ? 'growth' : 'reward'}
          />
          <Text style={[styles.desc, { color: theme.textSecondary }]}>
            Certaines récompenses (micro-crédit, épargne, plafonds élevés) nécessitent la
            présentation de votre Carte Nationale d’Identité (CNI).
          </Text>

          <Input
            label="Numéro de CNI"
            value={cniNumber}
            onChangeText={setCniNumber}
            placeholder="Ex. 112345678"
          />

          <Button
            title={hasFrontPhoto ? 'Photo CNI Recto ajoutée ✓' : 'Capturer CNI Recto'}
            onPress={() => setHasFrontPhoto(true)}
            variant={hasFrontPhoto ? 'growth' : 'outline'}
            size="sm"
          />

          <Button
            title={hasBackPhoto ? 'Photo CNI Verso ajoutée ✓' : 'Capturer CNI Verso'}
            onPress={() => setHasBackPhoto(true)}
            variant={hasBackPhoto ? 'growth' : 'outline'}
            size="sm"
          />
        </Card>

        <Button
          title="Soumettre ma vérification CNI"
          onPress={handleSubmit}
          disabled={!canSubmit}
          size="lg"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
  },
  close: {
    fontSize: 15,
    fontWeight: '700',
  },
  scroll: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
    paddingBottom: Spacing.five,
  },
  card: {
    gap: 14,
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
});
