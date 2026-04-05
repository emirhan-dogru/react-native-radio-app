import React, {useEffect, useState} from 'react';
import {StatusBar, LogBox} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ThemeProvider} from './providers/ThemeProvider';
import {QueryProvider} from './providers/QueryProvider';
import {AppNavigation} from './Navigation';
import {
  useTrackPlayerSetup,
  useTrackPlayerSync,
} from '@features/player/hooks/useTrackPlayer';
import {useFavoritesStore} from '@features/favorites/store/favoritesStore';
import {usePremiumStore} from '@features/premium/store/premiumStore';
import {iapService} from '@features/premium/services/iapService';
import {notificationService} from '@features/notifications/services/notificationService';
import {useTheme} from '@shared/theme/useTheme';
import {ErrorBoundary} from '@shared/components/ui/ErrorBoundary';
import '@shared/i18n';

// Suppress specific warnings in dev
if (__DEV__) {
  LogBox.ignoreLogs([
    'ViewPropTypes',
    'ColorPropType',
    "Codegen didn't run for",
    'VirtualizedLists should never be nested',
    'VirtualizedList: You have a large list',
  ]);
}

function AppContent() {
  const {theme, isDark} = useTheme();
  const [ready, setReady] = useState(false);

  useTrackPlayerSetup();
  useTrackPlayerSync();

  useEffect(() => {
    async function bootstrap() {
      try {
        // Load persisted state
        useFavoritesStore.getState().loadFavorites();
        usePremiumStore.getState().loadPremiumStatus();

        // Initialize IAP
        await iapService.initialize();

        // Request notification permission
        await notificationService.requestPermission();
      } catch (error) {
        if (__DEV__) {
          console.error('Bootstrap error:', error);
        }
      } finally {
        setReady(true);
      }
    }

    bootstrap();
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <>
      <StatusBar
        backgroundColor={theme.colors.background}
        barStyle={isDark ? 'light-content' : 'dark-content'}
        translucent={false}
      />
      <AppNavigation />
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={appStyle}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <ThemeProvider>
            <QueryProvider>
              <AppContent />
            </QueryProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const appStyle = {flex: 1};
