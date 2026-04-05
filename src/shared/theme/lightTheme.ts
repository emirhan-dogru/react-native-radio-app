import {spacing, radii, fontSizes, fontWeights, shadows} from './tokens';

export const lightTheme = {
  dark: false,
  colors: {
    primary: '#3B82F6',
    primaryDark: '#1D4ED8',
    primaryLight: '#DBEAFE',
    secondary: '#8B5CF6',
    accent: '#F59E0B',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceVariant: '#F1F5F9',
    card: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    border: '#E2E8F0',
    borderLight: '#F1F5F9',
    error: '#EF4444',
    success: '#22C55E',
    warning: '#F59E0B',
    skeleton: '#E2E8F0',
    playerBar: '#1E293B',
    playerBarText: '#F8FAFC',
    playerBarTextSecondary: '#94A3B8',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
    overlay: 'rgba(0,0,0,0.5)',
    gradient: {
      start: '#3B82F6',
      end: '#8B5CF6',
    },
    premium: {
      start: '#F59E0B',
      end: '#EF4444',
    },
  },
  spacing,
  radii,
  fontSizes,
  fontWeights,
  shadows,
};

export type AppTheme = typeof lightTheme;
