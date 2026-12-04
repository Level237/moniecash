import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import { SplashOverlay } from '@/features/splash';
import { MonieCashProvider } from '@/store/moniecash-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <MonieCashProvider>
      <ThemeProvider value={DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="(modals)/collect"
            options={{ presentation: 'modal', headerShown: false }}
          />
          <Stack.Screen
            name="(modals)/kyc"
            options={{ presentation: 'modal', headerShown: false }}
          />
          <Stack.Screen
            name="(modals)/notifications"
            options={{ presentation: 'modal', headerShown: false }}
          />
          <Stack.Screen
            name="(modals)/receipt/[id]"
            options={{ presentation: 'modal', headerShown: false }}
          />
        </Stack>
        <SplashOverlay />
        <StatusBar style="auto" />
      </ThemeProvider>
    </MonieCashProvider>
  );
}
