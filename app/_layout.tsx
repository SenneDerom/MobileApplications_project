import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WorkSans_400Regular } from '@expo-google-fonts/work-sans/400Regular';
import { WorkSans_600SemiBold } from '@expo-google-fonts/work-sans/600SemiBold';
import { WorkSans_700Bold } from '@expo-google-fonts/work-sans/700Bold';
import { LoadingScreen } from '@/components/LoadingScreen';
import { useAuthStore } from '@/state/useAuthStore';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    WorkSans_400Regular,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
  });

  // Restore the session saved on the device (stays logged in after closing the app).
  useEffect(() => {
    void useAuthStore.getState().initialize();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      {/* If the fonts cannot load, show the app in the default font instead of blocking it. */}
      {fontsLoaded || fontError !== null ? <Slot /> : <LoadingScreen />}
    </SafeAreaProvider>
  );
}
