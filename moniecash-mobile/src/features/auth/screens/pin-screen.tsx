import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, BrandLogo } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { AuthPinPad } from '../components/auth-pin-pad';
import { formatCameroonPhone } from '../utils/phone';

interface PinScreenProps {
  mode: 'login' | 'create';
  phoneDigits: string;
  onBack: () => void;
  onVerifyPin?: (pin: string) => boolean;
  onCreatePin?: (pin: string) => void;
  onForgotPin?: () => void;
}

export function PinScreen({
  mode,
  phoneDigits,
  onBack,
  onVerifyPin,
  onCreatePin,
  onForgotPin,
}: PinScreenProps) {
  const [step, setStep] = useState<'enter' | 'confirm'>('enter');
  const [firstPin, setFirstPin] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [shakeTrigger, setShakeTrigger] = useState(0);

  const formattedPhone = `+237 ${formatCameroonPhone(phoneDigits)}`;

  useEffect(() => {
    if (value.length !== 4) return;

    const timer = setTimeout(() => {
      if (mode === 'login') {
        const valid = onVerifyPin?.(value) ?? false;
        if (!valid) {
          setError('Code PIN incorrect. Veuillez réessayer.');
          setShakeTrigger((n) => n + 1);
          setValue('');
        }
        return;
      }

      if (step === 'enter') {
        setFirstPin(value);
        setValue('');
        setError('');
        setStep('confirm');
        return;
      }

      if (value !== firstPin) {
        setError('Les deux codes PIN ne correspondent pas.');
        setShakeTrigger((n) => n + 1);
        setValue('');
        return;
      }

      onCreatePin?.(value);
    }, 120);

    return () => clearTimeout(timer);
  }, [value, mode, step, firstPin, onVerifyPin, onCreatePin]);

  const title =
    mode === 'login'
      ? 'Entrez votre code PIN'
      : step === 'enter'
        ? 'Créez votre code PIN'
        : 'Confirmez votre code PIN';

  const subtitle =
    mode === 'login'
      ? 'Saisissez votre code à 4 chiffres pour accéder à votre espace marchand.'
      : step === 'enter'
        ? 'Ce code à 4 chiffres sécurise vos connexions et encaissements.'
        : 'Saisissez à nouveau votre code PIN pour le confirmer.';

  const handleBack = () => {
    if (mode === 'create' && step === 'confirm') {
      setStep('enter');
      setFirstPin('');
      setValue('');
      setError('');
      return;
    }
    onBack();
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Top bar symétrique */}
      <View style={styles.topBar}>
        <BackButton onPress={handleBack} />
        <BrandLogo variant="dark" size="sm" />
        <View style={styles.topSpacer} />
      </View>

      {/* Corps : identité en haut, cases au centre, pavé numérique en zone pouce */}
      <View style={styles.body}>
        <View style={styles.headerBlock}>
          {phoneDigits ? (
            <View style={styles.phoneBadge}>
              <Text style={styles.phoneFlag}>🇨🇲</Text>
              <Text style={styles.phoneText}>{formattedPhone}</Text>
            </View>
          ) : null}

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        <AuthPinPad
          value={value}
          error={error}
          shakeTrigger={shakeTrigger}
          leftActionLabel={mode === 'login' && onForgotPin ? 'Oublié ?' : undefined}
          onLeftAction={onForgotPin}
          onChange={(next) => {
            setValue(next);
            if (error) setError('');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  topSpacer: {
    width: 44,
  },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.three,
    gap: Spacing.two,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 10,
  },
  phoneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Brand.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.full,
    marginBottom: 4,
  },
  phoneFlag: {
    fontSize: 14,
  },
  phoneText: {
    color: Brand.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    maxWidth: 300,
  },
});
