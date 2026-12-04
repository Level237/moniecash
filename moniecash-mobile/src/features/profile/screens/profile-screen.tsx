import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Headphones,
  Lock,
  LogOut,
  QrCode,
  ShieldCheck,
  Smartphone,
  Store,
} from 'lucide-react-native';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';
import { ProfileHero } from '../components/profile-hero';
import { SettingsRow } from '../components/settings-row';

const HERO_SKY_GRADIENT =
  'linear-gradient(180deg, #0432F3 0%, #1E5EFF 52%, #60A5FA 100%)';

export function ProfileScreen() {
  const { merchant, resetDemo } = useMonieCash();
  const isVerified = merchant.kycStatus === 'VERIFIED';

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vous déconnecter de votre compte marchand MonieCash ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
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
    <View style={[styles.root, { backgroundImage: HERO_SKY_GRADIENT }]}>
      <StatusBar style="light" />

      <SafeAreaView edges={['top']} style={styles.safeTop}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}>
          <ProfileHero
            businessName={merchant.businessName}
            businessType={merchant.businessType}
            location={merchant.location}
            phone={merchant.phone}
          />

          <View style={styles.whiteSheet}>
            {/* Section 1 : Mon activité */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Mon activité</Text>

              <SettingsRow
                icon={<QrCode size={19} color="#334155" strokeWidth={1.9} />}
                label="Mon QR Code boutique"
                value={merchant.merchantCode}
                onPress={() => router.push('/(modals)/collect')}
              />

              <SettingsRow
                icon={<Store size={19} color="#334155" strokeWidth={1.9} />}
                label="Secteur d’activité"
                value={merchant.category}
                onPress={() =>
                  Alert.alert(
                    'Informations boutique',
                    `${merchant.businessName}\n${merchant.businessType}\n${merchant.location}`
                  )
                }
              />

              <SettingsRow
                icon={<ShieldCheck size={19} color="#334155" strokeWidth={1.9} />}
                label="Vérification d’identité (CNI)"
                value={isVerified ? 'Vérifiée' : 'À compléter'}
                valueTone={isVerified ? 'growth' : 'primary'}
                showDivider={false}
                onPress={() => {
                  if (!isVerified) router.push('/(modals)/kyc');
                }}
              />
            </View>

            {/* Section 2 : Sécurité & comptes */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sécurité & comptes</Text>

              <SettingsRow
                icon={<Lock size={19} color="#334155" strokeWidth={1.9} />}
                label="Code PIN"
                value="Actif"
                onPress={() =>
                  Alert.alert(
                    'Code PIN',
                    'Votre compte est protégé par votre code PIN à 4 chiffres.'
                  )
                }
              />

              <SettingsRow
                icon={<Smartphone size={19} color="#334155" strokeWidth={1.9} />}
                label="Comptes Mobile Money"
                value="OM, MTN"
                onPress={() =>
                  Alert.alert(
                    'Comptes liés',
                    'Orange Money et MTN Mobile Money sont actifs pour vos encaissements.'
                  )
                }
              />

              <SettingsRow
                icon={<Headphones size={19} color="#334155" strokeWidth={1.9} />}
                label="Aide & support"
                value="Douala 7j/7"
                showDivider={false}
                onPress={() =>
                  Alert.alert(
                    'Support MonieCash',
                    'Contactez un conseiller marchand à Douala par WhatsApp ou téléphone.'
                  )
                }
              />
            </View>

            {/* Déconnexion */}
            <View style={styles.logoutSection}>
              <SettingsRow
                icon={<LogOut size={19} color={Brand.danger} strokeWidth={1.9} />}
                label="Se déconnecter"
                destructive
                showDivider={false}
                onPress={handleLogout}
              />
              <Text style={styles.version}>MonieCash v1.0.0</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Brand.primary,
  },
  safeTop: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: Spacing.three,
    paddingTop: 22,
    paddingBottom: Spacing.five,
    gap: 24,
  },
  section: {
    gap: 4,
  },
  sectionTitle: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  logoutSection: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 6,
    gap: 12,
  },
  version: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});
