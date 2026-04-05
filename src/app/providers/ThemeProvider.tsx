import React, {useCallback, useMemo, useState} from 'react';
import {Appearance, useColorScheme} from 'react-native';
import {ThemeContext, ThemeMode} from '@shared/theme/ThemeContext';
import {lightTheme} from '@shared/theme/lightTheme';
import {darkTheme} from '@shared/theme/darkTheme';
import {storage} from '@shared/services/storageService';

const THEME_STORAGE_KEY = 'app_theme_mode';

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    const stored = storage.getString(THEME_STORAGE_KEY);
    return (stored as ThemeMode) ?? 'system';
  });

  const setThemeMode = useCallback((mode: ThemeMode) => {
    storage.set(THEME_STORAGE_KEY, mode);
    setThemeModeState(mode);
    if (mode !== 'system') {
      Appearance.setColorScheme(mode);
    }
  }, []);

  const resolvedDark =
    themeMode === 'system' ? systemScheme === 'dark' : themeMode === 'dark';

  const value = useMemo(
    () => ({
      theme: resolvedDark ? darkTheme : lightTheme,
      themeMode,
      setThemeMode,
      isDark: resolvedDark,
    }),
    [resolvedDark, themeMode, setThemeMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
