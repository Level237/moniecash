import { StatusBar } from 'expo-status-bar';
import React, { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, BrandLogo } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { formatCameroonPhone } from '../utils/phone';

interface OtpScreenProps {
  phoneDigits: string;
  onBack: () => void;
  onVerified: () => void;
}

const OTP_LENGTH = 4;

export function OtpScreen({ phoneDigits, onBack, onVerified }: OtpScreenProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  const handleChange = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, OTP_LENGTH);
    setCode(clean);
    if (error) setError('');
    if (clean.length === OTP_LENGTH) {
      setTimeout(() => {
        onVerified();
      }, 160);
    }
  };

  const handleVerify = () => {
    if (code.length < OTP_LENGTH) {
      setError('Entrez les 4 chiffres reçus par SMS (démo : 1234).');
      return;
    }
    onVerified();
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.topBar}>
          <BackButton onPress={onBack} />
          <BrandLogo variant="dark" size="sm" />
          <View style={styles.topSpacer} />
        </View>

        <View style={styles.body}>
          <View style={styles.headerBlock}>
            <Text style={styles.title}>Vérifiez votre numéro</Text>
            <Text style={styles.subtitle}>
              Un code SMS à 4 chiffres a été envoyé au{' '}
              <Text style={styles.phoneStrong}>
                +237 {formatCameroonPhone(phoneDigits)}
              </Text>
              .
            </Text>

            {/* 4 cases OTP cliquables */}
            <Pressable
              onPress={() => inputRef.current?.focus()}
              style={styles.otpRow}>
              {Array.from({ length: OTP_LENGTH }).map((_, idx) => {
                const digit = code[idx] ?? '';
                const isActive = idx === code.length;
                return (
                  <View
                    key={idx}
                    style={[
                      styles.otpBox,
                      {
                        borderColor: error
                          ? Brand.danger
                          : isActive
                            ? Brand.primary
                            : digit
                              ? '#0F172A'
                              : '#E2E8F0',
                        backgroundColor: isActive ? '#FFFFFF' : '#F8FAFC',
                      },
                    ]}>
                    <Text style={styles.otpDigit}>{digit}</Text>
                  </View>
                );
              })}
            </Pressable>

            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleChange}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoComplete="sms-otp"
              maxLength={OTP_LENGTH}
              autoFocus
              style={styles.hiddenInput}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.resendWrap}>
              {countdown > 0 ? (
                <Text style={styles.countdownText}>
                  Renvoyer le code dans {countdown}s
                </Text>
              ) : (
                <Pressable onPress={() => setCountdown(30)} hitSlop={10}>
                  <Text style={styles.resendLink}>Renvoyer le code SMS</Text>
                </Pressable>
              )}
              <Text style={styles.demoHint}>Démo : tapez n’importe quels 4 chiffres (ex. 1234)</Text>
            </View>
          </View>

          <Pressable
            onPress={handleVerify}
            style={({ pressed }) => [
              styles.ctaButton,
              {
                backgroundColor:
                  code.length === OTP_LENGTH ? Brand.primary : '#94A3B8',
                opacity: pressed ? 0.88 : 1,
              },
            ]}>
            <Text style={styles.ctaText}>Vérifier</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 20,
    color: '#0F172A',
    fontWeight: '700',
  },
  topSpacer: {
    width: 40,
  },
  body: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    justifyContent: 'space-between',
    paddingTop: Spacing.four,
    paddingBottom: Spacing.four,
  },
  headerBlock: {
    alignItems: 'center',
    gap: 12,
  },
  title: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    maxWidth: 310,
  },
  phoneStrong: {
    color: '#0F172A',
    fontWeight: '700',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: Spacing.three,
  },
  otpBox: {
    width: 60,
    height: 64,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpDigit: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  errorText: {
    color: Brand.danger,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  resendWrap: {
    marginTop: Spacing.two,
    alignItems: 'center',
    gap: 6,
  },
  countdownText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  resendLink: {
    color: Brand.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  demoHint: {
    color: '#94A3B8',
    fontSize: 12,
  },
  ctaButton: {
    height: 54,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
