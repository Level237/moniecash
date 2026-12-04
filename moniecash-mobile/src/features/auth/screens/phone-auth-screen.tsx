import { StatusBar } from 'expo-status-bar';
import React, { type ComponentRef, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { AuthHero } from '../components/auth-hero';
import { PhoneInput } from '../components/phone-input';
import { isValidCameroonMobile } from '../utils/phone';

interface PhoneAuthScreenProps {
  /** Retourne un message d'erreur si le numéro est refusé, sinon void/null. */
  onSubmitPhone: (cleanDigits: string) => string | null | void;
}

export function PhoneAuthScreen({ onSubmitPhone }: PhoneAuthScreenProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [digits, setDigits] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hauteur fixe et stable : évite tout saut/recadrage brutal de la photo à l'ouverture du clavier.
  const heroHeight = Math.max(360, Math.round(height * 0.54));
  const isReady = isValidCameroonMobile(digits);

  const handleContinue = () => {
    if (isSubmitting) return;
    if (!isReady) {
      setError('Entrez un numéro camerounais valide à 9 chiffres.');
      return;
    }
    setError('');
    Keyboard.dismiss();
    setIsSubmitting(true);

    setTimeout(() => {
      const submitError = onSubmitPhone(digits);
      setIsSubmitting(false);
      if (submitError) {
        setError(submitError);
      }
    }, 750);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 12 },
          ]}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => {}}>
          {/* Visuel haut plein cadre avec fondu fluide vers le blanc */}
          <AuthHero height={heroHeight} />

          {/* Panneau blanc épuré */}
          <View style={styles.panel}>
            <View style={styles.formBlock}>
              {/* Vrai logo MonieCash centré */}
              <View style={styles.logoWrap}>
                <BrandLogo variant="dark" size="md" />
              </View>

              <Text style={styles.subtitle}>
                Connectez-vous ou créez votre compte marchand en quelques secondes.
              </Text>

              {/* Champ téléphone */}
              <View style={styles.inputSection}>
                <PhoneInput
                  digits={digits}
                  onChangeDigits={(next) => {
                    setDigits(next);
                    if (error) setError('');
                  }}
                  onFocusInput={() => {
                    setTimeout(() => {
                      scrollRef.current?.scrollToEnd({ animated: true });
                    }, 120);
                  }}
                  error={error}
                />
              </View>

              {/* Bouton Continuer simpliste avec suspense de vérification */}
              <Pressable
                disabled={isSubmitting}
                onPress={handleContinue}
                style={({ pressed }) => [
                  styles.ctaButton,
                  {
                    backgroundColor: isReady ? Brand.primary : '#94A3B8',
                    opacity: pressed || isSubmitting ? 0.86 : 1,
                  },
                ]}>
                {isSubmitting ? (
                  <View style={styles.loadingRow}>
                    <ActivityIndicator size="small" color="#FFFFFF" />
                    <Text style={styles.ctaText}>Vérification...</Text>
                  </View>
                ) : (
                  <Text style={styles.ctaText}>Continuer</Text>
                )}
              </Pressable>
            </View>

            {/* Note discrète ancrée en bas */}
            <Text style={styles.footerText}>
              Nouveau sur MonieCash ?{' '}
              <Text style={styles.footerHighlight}>
                Votre compte est créé automatiquement.
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  panel: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.one,
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  formBlock: {
    gap: 0,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 310,
    alignSelf: 'center',
  },
  inputSection: {
    marginTop: Spacing.four,
  },
  ctaButton: {
    marginTop: Spacing.three,
    height: 54,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  footerText: {
    marginTop: Spacing.four,
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  footerHighlight: {
    color: '#475569',
    fontWeight: '600',
  },
});
