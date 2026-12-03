import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import { formatCameroonPhone, stripPhoneDigits } from '../utils/phone';

interface PhoneInputProps {
  digits: string;
  onChangeDigits: (digits: string) => void;
  onFocusInput?: () => void;
  error?: string;
}

export function PhoneInput({
  digits,
  onChangeDigits,
  onFocusInput,
  error,
}: PhoneInputProps) {
  const [focused, setFocused] = useState(false);

  const formatted = formatCameroonPhone(digits);

  const borderColor = error
    ? Brand.danger
    : focused
      ? Brand.primary
      : '#E2E8F0';

  const backgroundColor = focused ? '#FFFFFF' : '#F8FAFC';

  return (
    <View style={styles.wrapper}>
      <View style={[styles.box, { borderColor, backgroundColor }]}>
        <View style={styles.countryBadge}>
          <Text style={styles.flag}>🇨🇲</Text>
          <Text style={styles.dialCode}>+237</Text>
        </View>

        <View style={styles.divider} />

        <TextInput
          value={formatted}
          onChangeText={(text) => onChangeDigits(stripPhoneDigits(text))}
          onFocus={() => {
            setFocused(true);
            onFocusInput?.();
          }}
          onBlur={() => setFocused(false)}
          placeholder="Entrez votre numéro de téléphone"
          placeholderTextColor="#94A3B8"
          keyboardType="phone-pad"
          maxLength={12}
          returnKeyType="done"
          style={styles.input}
          selectionColor={Brand.primary}
        />

        {digits.length > 0 ? (
          <Pressable
            onPress={() => onChangeDigits('')}
            hitSlop={10}
            style={styles.clearBtn}>
            <Text style={styles.clearText}>×</Text>
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  box: {
    height: 56,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  countryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  flag: {
    fontSize: 18,
  },
  dialCode: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    width: 1,
    height: 22,
    backgroundColor: '#E2E8F0',
  },
  input: {
    flex: 1,
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
  },
  clearBtn: {
    width: 24,
    height: 24,
    borderRadius: Radius.full,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: '#475569',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 17,
  },
  errorText: {
    color: Brand.danger,
    fontSize: 12.5,
    fontWeight: '600',
    paddingHorizontal: 2,
  },
});
