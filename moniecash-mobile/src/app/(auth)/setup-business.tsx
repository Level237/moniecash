import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Input } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

export default function SetupBusinessScreen() {
  const theme = useTheme();
  const { merchant, completeBusinessSetup } = useMonieCash();

  const [businessName, setBusinessName] = useState(merchant.businessName);
  const [businessType, setBusinessType] = useState(merchant.businessType);
  const [category, setCategory] = useState(merchant.category);
  const [location, setLocation] = useState(merchant.location);

  const handleFinish = () => {
    completeBusinessSetup({
      businessName,
      businessType,
      category,
      location,
    });
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={[styles.step, { color: theme.primary }]}>Étape 4 sur 4</Text>
          <Text style={[styles.title, { color: theme.text }]}>
            Configurez votre activité
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Ces informations apparaîtront sur votre QR Code MonieCash et vos reçus clients.
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Nom de votre activité"
            value={businessName}
            onChangeText={setBusinessName}
            placeholder="Ex. Boutique Bouba"
          />
          <Input
            label="Type d'activité"
            value={businessType}
            onChangeText={setBusinessType}
            placeholder="Boutique, commerce, restaurant..."
          />
          <Input
            label="Catégorie"
            value={category}
            onChangeText={setCategory}
            placeholder="Votre secteur d'activité"
          />
          <Input
            label="Localisation"
            value={location}
            onChangeText={setLocation}
            placeholder="Votre quartier ou votre ville (ex. Douala — Akwa)"
          />
        </View>

        <Button
          title="Activer mon QR Code MonieCash"
          onPress={handleFinish}
          variant="growth"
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
  scroll: {
    padding: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: 8,
    marginTop: Spacing.two,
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
  form: {
    gap: Spacing.three,
  },
});
