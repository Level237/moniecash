import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useMonieCash } from '@/store/moniecash-context';

const { width } = Dimensions.get('window');

interface Slide {
  id: string;
  tag: string;
  title: string;
  description: string;
  accent: string;
  highlight: string;
}

const SLIDES: Slide[] = [
  {
    id: '1',
    tag: 'Encaissement universel',
    title: 'Un seul QR Code pour tous vos clients',
    description:
      'Recevez vos paiements Orange Money et MTN Mobile Money directement sur votre compte marchand MonieCash.',
    accent: Brand.primary,
    highlight: 'OM + MTN MoMo',
  },
  {
    id: '2',
    tag: 'Suivi en temps réel',
    title: 'Gardez le contrôle sur votre activité',
    description:
      'Consultez vos ventes du jour, de la semaine et du mois, générez des reçus numériques et suivez votre caisse sans effort.',
    accent: Brand.growth,
    highlight: 'Reçus & Historique',
  },
  {
    id: '3',
    tag: 'Points de croissance',
    title: 'Encaissez, progressez, débloquez des avantages',
    description:
      'Chaque encaissement vous rapporte des points : bonus en FCFA, frais réduits, épargne et accès au micro-crédit.',
    accent: Brand.reward,
    highlight: 'Bonus & Micro-crédit',
  },
];

export default function OnboardingScreen() {
  const theme = useTheme();
  const { completeOnboarding } = useMonieCash();
  const listRef = useRef<FlatList<Slide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: { index?: number | null }[] }) => {
      if (viewableItems[0]?.index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  const finish = () => {
    completeOnboarding();
    router.replace('/(auth)/phone');
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      finish();
    }
  };

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.topBar}>
        <Text style={[styles.brand, { color: theme.primary }]}>MonieCash</Text>
        {!isLast ? (
          <Pressable onPress={finish} hitSlop={12}>
            <Text style={[styles.skip, { color: theme.textSecondary }]}>Passer</Text>
          </Pressable>
        ) : (
          <View />
        )}
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item, index }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.heroCard, { backgroundColor: item.accent }]}>
              <View style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>0{index + 1}</Text>
              </View>
              <Text style={styles.heroHighlight}>{item.highlight}</Text>
              <Text style={styles.heroCaption}>Easy marchand payments • Douala</Text>
            </View>

            <View style={styles.copy}>
              <Text style={[styles.tag, { color: item.accent }]}>{item.tag}</Text>
              <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
              <Text style={[styles.description, { color: theme.textSecondary }]}>
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, idx) => (
            <View
              key={s.id}
              style={[
                styles.dot,
                {
                  width: idx === activeIndex ? 28 : 8,
                  backgroundColor:
                    idx === activeIndex ? theme.primary : theme.backgroundSelected,
                },
              ]}
            />
          ))}
        </View>

        <Button
          title={isLast ? 'Commencer ma croissance' : 'Suivant'}
          onPress={handleNext}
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  brand: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  skip: {
    fontSize: 15,
    fontWeight: '600',
  },
  slide: {
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    gap: Spacing.four,
  },
  heroCard: {
    height: 240,
    borderRadius: Radius.xl,
    padding: Spacing.four,
    justifyContent: 'space-between',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  heroHighlight: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  heroCaption: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 13,
    fontWeight: '600',
  },
  copy: {
    gap: 10,
  },
  tag: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  description: {
    fontSize: 16,
    lineHeight: 23,
  },
  footer: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: Radius.full,
  },
});
