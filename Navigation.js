import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { navigationRef } from './helper/Navigation';
import HomeScreen from "./screens/Home";
import RadioScreen from "./screens/Radio";
import LocalScreen from "./screens/Local";
import SearchScreen from "./screens/Search";
import FavoriteScreen from './screens/Favorite';
import SettingScreen from './screens/Settings';
import ModeScreen from './screens/Mode';
import CountryScreen from './screens/Country';
import LanguageScreen from './screens/Language';
import MessageScreen from './screens/Message';
import PremiumScreen from './screens/Premium';
import BuyScreen from './screens/Buy';
import ConnectionScreen from './screens/Connection';
import DrawerContent from './components/Drawer/Drawer';
import Ionicons from 'react-native-vector-icons/Ionicons'
import FoundationIcon from 'react-native-vector-icons/Foundation'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { Color } from "./GlobalStyles";
import { observer, inject } from 'mobx-react';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const Navigation = ({ ThemeStore }) => {

  const { currentMode } = ThemeStore
  
  const BottomNavigators = () => {
    return (
      <Tab.Navigator
        screenOptions={{
          headerShown: false, tabBarLabel: () => null,
          tabBarStyle: {
            backgroundColor: currentMode === 'light' ? '#fff' : Color.darkPrimaryColor,
            borderTopWidth: 0
          },
          tabBarActiveTintColor: currentMode === 'light' ? '#000' : Color.white0,
          tabBarInactiveTintColor: currentMode === 'light' ? '#0008' : '#fff8',
        }}

      >
        <Tab.Screen name="Home" component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <FoundationIcon
                name={'home'}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tab.Screen name="Search" component={SearchScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? 'search' : 'search-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Tab.Screen name="Favorite" component={FavoriteScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? 'heart' : 'heart-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tab.Screen name="Local" component={LocalScreen} options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name={'playlist-music-outline'}
              size={size}
              color={color}
            />
          ),
        }} />
      </Tab.Navigator>
    )
  }

  const DrawerNavigators = () => {
    return (
      <Drawer.Navigator screenOptions={{ headerShown: false }}
        drawerContent={props => <DrawerContent {...props} />}
      >
        <Drawer.Screen name="Drawer" component={BottomNavigators} />
      </Drawer.Navigator>
    )
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }}>
        <Stack.Screen name="HomeStack" component={DrawerNavigators} />
        <Stack.Screen name="Settings" component={SettingScreen} />
        <Stack.Screen name="Mode" component={ModeScreen} />
        <Stack.Screen name="Country" component={CountryScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="Message" component={MessageScreen} />
        <Stack.Screen name="Radio" component={RadioScreen} options={{ headerShown: false, ...TransitionPresets.RevealFromBottomAndroid, }} />
        <Stack.Screen name="Premium" component={PremiumScreen} />
        <Stack.Screen name="Buy" component={BuyScreen} />
        <Stack.Screen name="Connection" component={ConnectionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default inject(
  'ThemeStore'
)(observer(Navigation));