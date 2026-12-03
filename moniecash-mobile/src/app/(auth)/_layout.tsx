import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="phone" />
      <Stack.Screen name="pin" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="create-pin" />
      <Stack.Screen name="setup-business" />
    </Stack>
  );
}
