import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import * as SplashScreen from 'expo-splash-screen';
import "../global.css";
import { useFonts } from "@expo-google-fonts/work-sans"

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useFrameworkReady();

  const [fontsLoaded, fontError] = useFonts({
    "WorkSans-Semibold": require("../assets/fonts/WorkSans-Semibold.ttf"),
    "WorkSans-Regular": require("../assets/fonts/WorkSans-Regular.ttf"),
    "WorkSans-Bold": require("../assets/fonts/WorkSans-Bold.ttf"),
    "WorkSans-Medium": require("../assets/fonts/WorkSans-Medium.ttf"),
    "Thunder": require("../assets/fonts/Thunder-LC.ttf"),
    "Thunder-Bold": require("../assets/fonts/Thunder-BoldLC.ttf"),
    "Thunder-SemiBold": require("../assets/fonts/Thunder-SemiBoldLC.ttf"),
    "Thunder-Medium": require("../assets/fonts/Thunder-MediumLC.ttf"),
    "Thunder-ExtraBold": require("../assets/fonts/Thunder-ExtraBoldLC.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="stylist/[id]" />
        <Stack.Screen name="calendar/[id]" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}