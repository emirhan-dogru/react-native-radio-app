import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '@shared/theme/useTheme';
import {PlayerBar} from '@features/player/components/PlayerBar';
import {usePlayerStore} from '@features/player/store/playerStore';

const TAB_ICONS: Record<string, {active: string; inactive: string}> = {
  Home: {active: 'home', inactive: 'home-outline'},
  Explore: {active: 'compass', inactive: 'compass-outline'},
  Favorites: {active: 'heart', inactive: 'heart-outline'},
  Settings: {active: 'settings', inactive: 'settings-outline'},
};

export function CustomTabBar({state, navigation}: BottomTabBarProps) {
  const {theme} = useTheme();
  const currentStation = usePlayerStore(s => s.currentStation);
  const insets = useSafeAreaInsets();

  return (
    <View style={{backgroundColor: theme.colors.tabBar}}>
      {currentStation != null && <PlayerBar />}
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.tabBar,
            borderTopColor: theme.colors.tabBarBorder,
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ]}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const icons = TAB_ICONS[route.name] ?? {
            active: 'ellipse',
            inactive: 'ellipse-outline',
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityLabel={route.name}
              accessibilityState={isFocused ? {selected: true} : {}}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              }}
              style={styles.tab}>
              <Icon
                name={isFocused ? icons.active : icons.inactive}
                size={24}
                color={
                  isFocused
                    ? theme.colors.primary
                    : theme.colors.textTertiary
                }
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    minHeight: 44,
  },
});
