import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useTheme} from '@shared/theme/useTheme';
import {CustomTabBar} from '@shared/components/layout/TabBar';
import {ErrorBoundary} from '@shared/components/ui/ErrorBoundary';
import {useOnboardingStore} from '@features/onboarding/store/onboardingStore';
import type {RootStackParamList, TabParamList} from '@apptypes/navigation';

// Screens
import {HomeScreen} from '@features/stations/screens/HomeScreen';
import {ExploreScreen} from '@features/stations/screens/ExploreScreen';
import {SearchScreen} from '@features/stations/screens/SearchScreen';
import {StationsByCountryScreen} from '@features/stations/screens/StationsByCountryScreen';
import {StationsByGenreScreen} from '@features/stations/screens/StationsByGenreScreen';
import {FavoritesScreen} from '@features/favorites/screens/FavoritesScreen';
import {SettingsScreen} from '@features/settings/screens/SettingsScreen';
import {PlayerScreen} from '@features/player/components/PlayerScreen';
import {PremiumScreen} from '@features/premium/screens/PremiumScreen';
import {ThemePickerScreen} from '@features/settings/components/ThemePickerScreen';
import {LanguagePickerScreen} from '@features/settings/components/LanguagePickerScreen';
import {LegalScreen} from '@features/settings/screens/LegalScreen';
import {OnboardingScreen} from '@features/onboarding/screens/OnboardingScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{headerShown: false}}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigation() {
  const {theme} = useTheme();
  const isOnboardingComplete = useOnboardingStore(s => s.isComplete);

  return (
    <ErrorBoundary>
      <NavigationContainer
        theme={{
          dark: theme.dark,
          colors: {
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.card,
            text: theme.colors.text,
            border: theme.colors.border,
            notification: theme.colors.primary,
          },
          fonts: {
            regular: {fontFamily: 'System', fontWeight: '400' as const},
            medium: {fontFamily: 'System', fontWeight: '500' as const},
            bold: {fontFamily: 'System', fontWeight: '700' as const},
            heavy: {fontFamily: 'System', fontWeight: '900' as const},
          },
        }}>
        <Stack.Navigator screenOptions={{headerShown: false}}>
          {!isOnboardingComplete && (
            <Stack.Screen
              name="Onboarding"
              component={OnboardingScreen}
              options={{animation: 'fade'}}
            />
          )}
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{
              animation: 'slide_from_bottom',
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="Search"
            component={SearchScreen}
            options={{animation: 'fade_from_bottom'}}
          />
          <Stack.Screen
            name="Premium"
            component={PremiumScreen}
            options={{animation: 'slide_from_bottom'}}
          />
          <Stack.Screen
            name="StationsByCountry"
            component={StationsByCountryScreen}
            options={{animation: 'slide_from_right'}}
          />
          <Stack.Screen
            name="StationsByGenre"
            component={StationsByGenreScreen}
            options={{animation: 'slide_from_right'}}
          />
          <Stack.Screen
            name="ThemePicker"
            component={ThemePickerScreen}
            options={{animation: 'slide_from_right'}}
          />
          <Stack.Screen
            name="LanguagePicker"
            component={LanguagePickerScreen}
            options={{animation: 'slide_from_right'}}
          />
          <Stack.Screen
            name="Legal"
            component={LegalScreen}
            options={{animation: 'slide_from_right'}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ErrorBoundary>
  );
}
