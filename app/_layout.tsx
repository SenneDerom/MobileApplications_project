import { useEffect } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from '@/state/useAuthStore';

export default function RootLayout() {
  // Restore the session saved on the device (stays logged in after closing the app).
  useEffect(() => {
    void useAuthStore.getState().initialize();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Slot />
    </SafeAreaProvider>
  );
}
