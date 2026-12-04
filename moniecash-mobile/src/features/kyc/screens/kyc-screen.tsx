import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Camera, CheckCircle2, Lock, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Radius, Spacing } from '@/constants/theme';
import { useMonieCash } from '@/store/moniecash-context';

export function KycScreen() {
  const { submitKyc } = useMonieCash();
  const [cniNumber, setCniNumber] = useState('');
  const [focused, setFocused] = useState(false);
  const [hasFront, setHasFront] = useState(false);
  const [hasBack, setHasBack] = useState(false);

  const canSubmit = cniNumber.trim().length >= 6 && hasFront && hasBack;

  const handleSubmit = () => {
    if (!canSubmit) return;
    submitKyc(cniNumber.trim());
    Alert.alert(
      'Identité vérifiée',
      'Votre CNI a été validée. Les offres de micro-crédit et d’épargne sont désormais accessibles.',
      [{ text: 'Continuer', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={14}
            accessibilityLabel="Fermer"
            style={({ pressed }) => ({ opacity: pressed ? 0.55 : 1 })}>
            <X size={23} color="#0F172A" strokeWidth={2} />
          </Pressable>
          <Text style={styles.topTitle}>Vérification d’identité</Text>
          <View style={styles.topSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.formContent}>
            <View style={styles.intro}>
              <Text style={styles.title}>Carte Nationale d’Identité</Text>
              <Text style={styles.subtitle}>
                Requis pour activer le micro-crédit, l’épargne marchand et augmenter vos plafonds
                de retrait.
              </Text>
            </View>

            {/* Numéro CNI */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Numéro de CNI</Text>
              <TextInput
                value={cniNumber}
                onChangeText={setCniNumber}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Ex. 112345678"
                placeholderTextColor="#94A3B8"
                autoCapitalize="characters"
                style={[
                  styles.input,
                  {
                    borderColor: focused ? Brand.primary : '#E2E8F0',
                    backgroundColor: focused ? '#FFFFFF' : '#F8FAFC',
                  },
                ]}
              />
            </View>

            {/* Photos Recto / Verso */}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Photos du document</Text>

              <CaptureTile
                label="CNI — Face avant (Recto)"
                hint="Photo nette, bien éclairée"
                captured={hasFront}
                onPress={() => setHasFront(true)}
              />

              <CaptureTile
                label="CNI — Face arrière (Verso)"
                hint="Toutes les informations lisibles"
                captured={hasBack}
                onPress={() => setHasBack(true)}
              />
            </View>

            {/* Note sécurité */}
            <View style={styles.privacyRow}>
              <Lock size={14} color="#64748B" strokeWidth={2} />
              <Text style={styles.privacyText}>
                Vos documents sont chiffrés et utilisés uniquement pour la vérification
                réglementaire.
              </Text>
            </View>
          </View>

          <Pressable
            disabled={!canSubmit}
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.submitBtn,
              {
                backgroundColor: canSubmit ? Brand.primary : '#94A3B8',
                opacity: pressed ? 0.88 : 1,
              },
            ]}>
            <Text style={styles.submitText}>Valider ma vérification</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function CaptureTile({
  label,
  hint,
  captured,
  onPress,
}: {
  label: string;
  hint: string;
  captured: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.captureTile,
        captured && styles.captureTileDone,
        { opacity: pressed ? 0.8 : 1 },
      ]}>
      {captured ? (
        <CheckCircle2 size={21} color={Brand.growth} strokeWidth={2.2} />
      ) : (
        <Camera size={21} color="#334155" strokeWidth={1.9} />
      )}
      <View style={styles.captureTextWrap}>
        <Text style={[styles.captureLabel, captured && styles.captureLabelDone]}>
          {label}
        </Text>
        <Text style={styles.captureHint}>
          {captured ? 'Photo ajoutée' : hint}
        </Text>
      </View>
    </Pressable>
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
    paddingVertical: 14,
  },
  topTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
  },
  topSpacer: {
    width: 23,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: 8,
    paddingBottom: Spacing.four,
    justifyContent: 'space-between',
    gap: 24,
  },
  formContent: {
    gap: 22,
  },
  intro: {
    gap: 6,
  },
  title: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
  },
  field: {
    gap: 10,
  },
  fieldLabel: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  input: {
    height: 54,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    color: '#0F172A',
    fontSize: 15.5,
    fontWeight: '600',
  },
  captureTile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  captureTileDone: {
    borderStyle: 'solid',
    borderColor: Brand.growth,
    backgroundColor: '#F0FDF4',
  },
  captureTextWrap: {
    flex: 1,
    gap: 2,
  },
  captureLabel: {
    color: '#0F172A',
    fontSize: 14.5,
    fontWeight: '700',
  },
  captureLabelDone: {
    color: '#065F46',
  },
  captureHint: {
    color: '#64748B',
    fontSize: 12.5,
    fontWeight: '500',
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  privacyText: {
    flex: 1,
    color: '#64748B',
    fontSize: 12.5,
    lineHeight: 18,
  },
  submitBtn: {
    height: 54,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
