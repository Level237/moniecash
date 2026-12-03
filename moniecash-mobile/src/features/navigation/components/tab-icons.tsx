import React from 'react';
import { StyleSheet, View } from 'react-native';

export type TabIconName = 'home' | 'rewards' | 'activity' | 'profile';

interface IconProps {
  name: TabIconName;
  color: string;
  focused: boolean;
}

/**
 * Icônes géométriques pures (zéro dépendance externe, rendu identique iOS/Android/Web,
 * aucun décalage de ligne contrairement aux glyphes Unicode).
 */
export function TabIcon({ name, color, focused }: IconProps) {
  if (name === 'home') {
    return (
      <View style={styles.box}>
        {/* Toit */}
        <View
          style={[
            styles.homeRoof,
            {
              borderLeftColor: color,
              borderTopColor: color,
            },
          ]}
        />
        {/* Corps maison */}
        <View
          style={[
            styles.homeBody,
            {
              borderColor: color,
              backgroundColor: focused ? color : 'transparent',
            },
          ]}>
          <View
            style={[
              styles.homeDoor,
              { backgroundColor: focused ? '#FFFFFF' : color },
            ]}
          />
        </View>
      </View>
    );
  }

  if (name === 'rewards') {
    return (
      <View style={styles.box}>
        {/* Ruban supérieur */}
        <View style={styles.giftBowRow}>
          <View style={[styles.giftBowLoop, { borderColor: color }]} />
          <View style={[styles.giftBowLoop, { borderColor: color }]} />
        </View>
        {/* Couvercle */}
        <View
          style={[
            styles.giftLid,
            {
              borderColor: color,
              backgroundColor: focused ? color : 'transparent',
            },
          ]}
        />
        {/* Boîte */}
        <View
          style={[
            styles.giftBox,
            {
              borderColor: color,
              backgroundColor: focused ? color : 'transparent',
            },
          ]}>
          <View
            style={[
              styles.giftRibbonV,
              { backgroundColor: focused ? '#FFFFFF' : color },
            ]}
          />
        </View>
      </View>
    );
  }

  if (name === 'activity') {
    return (
      <View style={[styles.box, styles.chartBox]}>
        <View
          style={[
            styles.bar,
            {
              height: 9,
              backgroundColor: focused ? color : 'transparent',
              borderColor: color,
              borderWidth: focused ? 0 : 1.8,
            },
          ]}
        />
        <View
          style={[
            styles.bar,
            {
              height: 15,
              backgroundColor: focused ? color : 'transparent',
              borderColor: color,
              borderWidth: focused ? 0 : 1.8,
            },
          ]}
        />
        <View
          style={[
            styles.bar,
            {
              height: 20,
              backgroundColor: focused ? color : 'transparent',
              borderColor: color,
              borderWidth: focused ? 0 : 1.8,
            },
          ]}
        />
      </View>
    );
  }

  // profile
  return (
    <View style={styles.box}>
      <View
        style={[
          styles.profileHead,
          {
            borderColor: color,
            backgroundColor: focused ? color : 'transparent',
          },
        ]}
      />
      <View
        style={[
          styles.profileShoulders,
          {
            borderColor: color,
            backgroundColor: focused ? color : 'transparent',
          },
        ]}
      />
    </View>
  );
}

/**
 * Icône QR Code géométrique pour le bouton central Encaisser.
 */
export function QrActionIcon({ color = '#FFFFFF' }: { color?: string }) {
  return (
    <View style={styles.qrWrap}>
      <View style={styles.qrRow}>
        <View style={[styles.qrCorner, { borderColor: color }]}>
          <View style={[styles.qrDot, { backgroundColor: color }]} />
        </View>
        <View style={[styles.qrCorner, { borderColor: color }]}>
          <View style={[styles.qrDot, { backgroundColor: color }]} />
        </View>
      </View>
      <View style={styles.qrRow}>
        <View style={[styles.qrCorner, { borderColor: color }]}>
          <View style={[styles.qrDot, { backgroundColor: color }]} />
        </View>
        <View style={styles.qrBottomRight}>
          <View style={[styles.qrMini, { backgroundColor: color }]} />
          <View style={[styles.qrMini, { backgroundColor: color, alignSelf: 'flex-end' }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Home
  homeRoof: {
    width: 13,
    height: 13,
    borderLeftWidth: 2,
    borderTopWidth: 2,
    borderRadius: 1.5,
    transform: [{ rotate: '45deg' }, { translateY: 3 }],
  },
  homeBody: {
    width: 16,
    height: 11,
    borderWidth: 2,
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -4,
  },
  homeDoor: {
    width: 4.5,
    height: 5.5,
    borderTopLeftRadius: 1.5,
    borderTopRightRadius: 1.5,
  },
  // Gift / Rewards
  giftBowRow: {
    flexDirection: 'row',
    gap: 1,
    marginBottom: -1,
  },
  giftBowLoop: {
    width: 6,
    height: 4.5,
    borderWidth: 1.6,
    borderRadius: 3,
  },
  giftLid: {
    width: 18,
    height: 4.5,
    borderWidth: 1.8,
    borderRadius: 1.5,
  },
  giftBox: {
    width: 15,
    height: 10,
    borderWidth: 1.8,
    borderTopWidth: 0,
    borderBottomLeftRadius: 2.5,
    borderBottomRightRadius: 2.5,
    alignItems: 'center',
  },
  giftRibbonV: {
    width: 2,
    height: '100%',
  },
  // Activity chart
  chartBox: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3.5,
    paddingBottom: 2,
  },
  bar: {
    width: 5,
    borderRadius: 2,
  },
  // Profile
  profileHead: {
    width: 8.5,
    height: 8.5,
    borderRadius: 4.5,
    borderWidth: 2,
    marginBottom: 2,
  },
  profileShoulders: {
    width: 16,
    height: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 2,
    borderBottomWidth: 0,
  },
  // QR Center icon
  qrWrap: {
    width: 22,
    height: 22,
    justifyContent: 'space-between',
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  qrCorner: {
    width: 9.5,
    height: 9.5,
    borderWidth: 2,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrDot: {
    width: 3,
    height: 3,
    borderRadius: 0.5,
  },
  qrBottomRight: {
    width: 9.5,
    height: 9.5,
    justifyContent: 'space-between',
    padding: 0.5,
  },
  qrMini: {
    width: 4,
    height: 4,
    borderRadius: 1,
  },
});
