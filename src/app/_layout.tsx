import { Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { View, useColorScheme } from "react-native";

import { AppDarkTheme, AppLightTheme, Colors } from "@/constants/theme";

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 500, fade: true });

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? AppDarkTheme : AppLightTheme;
  const background = isDark ? Colors.dark.background : Colors.light.background;

  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Load fonts, check auth, prefetch critical data, etc.
        // await Font.loadAsync({ ... });
        // await authStore.rehydrate();
      } catch (e) {
        console.warn("Startup error:", e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  const onLayout = useCallback(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  // Return null until ready — the native splash stays visible,
  // preventing any flash of unstyled or partial content.
  if (!appIsReady) return null;

  return (
    <ThemeProvider value={theme}>
      <View style={{ flex: 1, backgroundColor: background }} onLayout={onLayout}>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor: background },
          }}
        />
        <StatusBar style="auto" />
      </View>
    </ThemeProvider>
  );
}
