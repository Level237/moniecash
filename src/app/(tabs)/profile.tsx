import { router } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge, Button, Card } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function ProfileTabScreen() {
  const theme = useTheme();
  const { merchant, level, growthPoints, resetDemo } = useMonieCash();

  const handleReset = () => {
    Alert.alert(
      'Réinitialiser le parcours démo',
      'Revenir à l’écran d’onboarding pour tester tout le flux depuis le début ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Recommencer',
          style: 'destructive',
          onPress: () => {
            resetDemo();
            router.replace('/(onboarding)');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: theme.text }]}>Profil Marchand</Text>

        <Card style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.businessName, { color: theme.text }]}>
                {merchant.businessName}
              </Text>
              <Text style={[styles.meta, { color: theme.textSecondary }]}>
                {merchant.businessType} • {merchant.category}
              </Text>
            </View>
            <Badge
              label={merchant.kycStatus === 'VERIFIED' ? 'KYC Vérifié' : 'KYC Non vérifié'}
              variant={merchant.kycStatus === 'VERIFIED' ? 'growth' : 'reward'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.infoGrid}>
            <InfoRow label="Téléphone" value={merchant.phone} />
            <InfoRow label="Localisation" value={merchant.location} />
            <InfoRow label="Code marchand" value={merchant.merchantCode} />
            <InfoRow label="Croissance" value={`Niveau ${level} (${growthPoints} pts)`} />
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Actions compte</Text>
          <Button
            title="Afficher mon QR Code Boutique"
            onPress={() => router.push('/(modals)/collect')}
            variant="primary"
          />
          <Button
            title={
              merchant.kycStatus === 'VERIFIED'
                ? 'Identité CNI déjà vérifiée ✓'
                : 'Vérifier mon identité (CNI)'
            }
            onPress={() => router.push('/(modals)/kyc')}
            variant="outline"
            disabled={merchant.kycStatus === 'VERIFIED'}
          />
          <Button
            title="Rejouer le parcours Onboarding (Démo)"
            onPress={handleReset}
            variant="secondary"
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.five,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '900',
  },
  card: {
    gap: 14,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  businessName: {
    fontSize: 20,
    fontWeight: '800',
  },
  meta: {
    fontSize: 14,
    marginTop: 4,
  },
  divider: {
    height: 1,
  },
  infoGrid: {
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
});
