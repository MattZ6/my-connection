import { isDynamicColorAvailable } from "@expo/ui/jetpack-compose";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AppState, Platform, useColorScheme } from "react-native";
import { SettingsRepository } from "@/repositories/settings";

import { darkTheme } from "@/theme/dark";
import { lightTheme } from "@/theme/light";
import { generateSystemColors } from "@/theme/semantic/colors";
import { generateSystemTheme } from "@/theme/system";

import type { ThemeContextTypes, ThemeProviderTypes } from "./types";

export const ThemeContext = createContext({} as ThemeContextTypes.Context);

const IS_DYNAMIC_COLORS_AVAILABLE = Platform.select({
  android: isDynamicColorAvailable,
  default: false,
});

export function ThemeProvider({ children }: ThemeProviderTypes.Props) {
  const [isUsingAndroidDynamicColors, setIsUsingAndroidDynamicColors] =
    useState(() => {
      if (!IS_DYNAMIC_COLORS_AVAILABLE) {
        return false;
      }

      const storedValue = SettingsRepository.getAndroidDynamicColorsFlag();

      if (storedValue === null) {
        return true;
      }

      return storedValue;
    });
  const deviceColorScheme = useColorScheme();
  const [appColorScheme, setAppColorScheme] =
    useState<ThemeContextTypes.ThemeOption>(() => {
      const storedTheme = SettingsRepository.getTheme();
      return storedTheme ?? "system";
    });

  /**
   * Dynamic colors are resolved once, when the theme is generated. Changing the
   * wallpaper doesn't change any of the values above, so we bump this revision
   * when the app comes back to the foreground with a different palette.
   */
  const [dynamicColorsRevision, setDynamicColorsRevision] = useState(0);

  const isFollowingDynamicColors =
    appColorScheme === "system" && isUsingAndroidDynamicColors;

  useEffect(() => {
    if (!isFollowingDynamicColors) {
      return;
    }

    const getPaletteSignature = () =>
      JSON.stringify(generateSystemColors({ useDynamicColors: true }));

    let lastPaletteSignature = getPaletteSignature();

    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState !== "active") {
        return;
      }

      const paletteSignature = getPaletteSignature();

      if (paletteSignature === lastPaletteSignature) {
        return;
      }

      lastPaletteSignature = paletteSignature;
      setDynamicColorsRevision((previousValue) => previousValue + 1);
    });

    return () => subscription.remove();
  }, [isFollowingDynamicColors]);

  const resolvedMode = useMemo(() => {
    if (appColorScheme === "system") {
      if (deviceColorScheme !== "dark" && deviceColorScheme !== "light") {
        return "light";
      }

      return deviceColorScheme;
    }

    return appColorScheme;
  }, [appColorScheme, deviceColorScheme]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: dynamicColorsRevision forces the dynamic palette to be read again after a wallpaper change
  const themeConfig = useMemo(() => {
    if (appColorScheme === "system") {
      if (isUsingAndroidDynamicColors) {
        return generateSystemTheme({ useDynamicColors: true });
      }

      if (deviceColorScheme === "light") {
        return lightTheme;
      }

      return darkTheme;
    }

    if (appColorScheme === "light") {
      return lightTheme;
    }

    return darkTheme;
  }, [
    appColorScheme,
    deviceColorScheme,
    isUsingAndroidDynamicColors,
    dynamicColorsRevision,
  ]);

  const changeTheme = useCallback((input: ThemeContextTypes.ThemeOption) => {
    setAppColorScheme(input);
    SettingsRepository.saveTheme(input);
  }, []);

  useEffect(
    () =>
      SettingsRepository.saveAndroidDynamicColorsFlag(
        isUsingAndroidDynamicColors,
      ),
    [isUsingAndroidDynamicColors],
  );

  const toggleAndroidDynamicColors = useCallback(() => {
    if (IS_DYNAMIC_COLORS_AVAILABLE) {
      setIsUsingAndroidDynamicColors((previousValue) => !previousValue);
    }
  }, []);

  const contextValue = useMemo<ThemeContextTypes.Context>(
    () => ({
      theme: appColorScheme,
      resolvedTheme: resolvedMode,
      changeTheme,
      isUsingAndroidDynamicColors,
      toggleAndroidDynamicColors,
      isAndroidDynamicColorsAvailable: IS_DYNAMIC_COLORS_AVAILABLE,
      ...themeConfig,
    }),
    [
      appColorScheme,
      resolvedMode,
      changeTheme,
      themeConfig,
      isUsingAndroidDynamicColors,
      toggleAndroidDynamicColors,
    ],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
