import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

// Prevent auto-hiding the splash screen
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'Poppins-Regular': require('../src/assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../src/assets/fonts/Poppins-Medium.ttf'),
    'Poppins-Bold': require('../src/assets/fonts/Poppins-Bold.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'Home',
            headerShown: true 
          }} 
        />
        <Stack.Screen 
          name="detail" 
          options={{ 
            title: 'Detail',
            headerShown: true,
            presentation: 'card'
          }} 
        />
        <Stack.Screen 
          name="typography-showcase" 
          options={{ 
            title: 'Typography Showcase',
            headerShown: true,
            presentation: 'card'
          }} 
        />
        <Stack.Screen 
          name="button-showcase" 
          options={{ 
            title: 'Button Showcase',
            headerShown: true,
            presentation: 'card'
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
