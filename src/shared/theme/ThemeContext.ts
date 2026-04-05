import {createContext} from 'react';
import type {AppTheme} from './lightTheme';
import {lightTheme} from './lightTheme';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeContextValue {
  theme: AppTheme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: lightTheme,
  themeMode: 'system',
  setThemeMode: () => {},
  isDark: false,
});
