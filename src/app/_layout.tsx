import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { BookingProvider } from '@/booking-context';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
        <Stack.Screen name="book" options={{ title: 'Book a table' }} />
        <Stack.Screen name="preorder" options={{ title: 'Pre-order' }} />
        <Stack.Screen name="confirmed" options={{ headerShown: false, gestureEnabled: false }} />
      </Stack>
    </BookingProvider>
  );
}
