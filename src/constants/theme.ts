import { DarkTheme, DefaultTheme } from "expo-router";

type Theme = typeof DefaultTheme;

/**
 * Single source of truth for app colors.
 * `background` MUST match the splash backgroundColor values in app.json
 * (light: #FFFFFF, dark: #151718) so the splash → app transition is seamless.
 */
export const Colors = {
  light: {
    background: "#FFFFFF",
    text: "#11181C",
  },
  dark: {
    background: "#151718",
    text: "#ECEDEE",
  },
} as const;

export const AppLightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.light.background,
    card: Colors.light.background,
    text: Colors.light.text,
  },
};

export const AppDarkTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: Colors.dark.background,
    card: Colors.dark.background,
    text: Colors.dark.text,
  },
};
