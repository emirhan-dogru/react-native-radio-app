import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { navigationRef } from './helper/Navigation';
import HomeScreen from "./screens/Home";
import RadioScreen from "./screens/Radio";
import FavoriteScreen from './screens/Favorite';
import SettingScreen from './screens/Settings';
import ModeScreen from './screens/Mode';
import CountryScreen from './screens/Country';
import LanguageScreen from './screens/Language';
import MessageScreen from './screens/Message';
import PremiumScreen from './screens/Premium';
import BuyScreen from './screens/Buy';
import ConnectionScreen from './screens/Connection';
import AllStationsScreen from './screens/Local';
import DrawerContent from './components/Drawer/Drawer';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { Color, FontFamily } from "./GlobalStyles";
import { observer, inject } from 'mobx-react';
import { Image } from "react-native";
import { t } from "i18next";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const Navigation = ({ ThemeStore  , PremiumStore}) => {

  const { currentMode } = ThemeStore
  const {premium} = PremiumStore
  
  const BottomNavigators = () => {
    return (
      <Tab.Navigator
      initialRouteName="Home"
        screenOptions={{
          headerShown: false, tabBarLabel: () => null,
          tabBarStyle: {
            backgroundColor: currentMode === 'light' ? '#fafafa' : Color.darkPrimaryColor,
            paddingTop: 10,
            paddingBottom: 10,
  height: 60,
          },
          tabBarActiveTintColor: Color.primaryColor,
          tabBarInactiveTintColor: currentMode === 'light' ? '#0008' : '#fff8',
          tabBarLabelStyle: { fontSize: 12, fontWeight: "bold", fontFamily : FontFamily.circularStd },
        }}

      >

         <Tab.Screen name="Favorite" component={FavoriteScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? 'star' : 'star'}
                size={size}
                color={color}
                style={{marginTop : -5}}
              />
            ),
            tabBarLabel: t('drawer.FavoriteChanellBtn'),
          }}
        />
        <Tab.Screen name="Home" component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons
                name={'search'}
                size={30}
                color={color}
                style={{marginTop : -5}}
              />
            ),
            tabBarLabel: t('search.title'),
          }}
        />

 {
 !premium && (
  <Tab.Screen name="PremiumScreen" component={PremiumScreen} options={{
    tabBarIcon: ({focused, color, size }) => (
      <Image
    source={
      focused
        ? require('./assets/nav_light_active_logo.png') // Aktif olduğunda gösterilecek resim
        : require('./assets/nav_light_inactive_logo.png') // Pasif olduğunda gösterilecek resim
    }
    style={{ width: 45, height: 45 , marginTop : -5 }} // İkon boyutunu ayarlayın
  />
    ),
    tabBarLabel: t('drawer.PremiumBtnTitle'),
  }} />
 )
 }        
       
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
        <Stack.Screen name="AllStations" component={AllStationsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default inject(
  'ThemeStore',
  'PremiumStore'
)(observer(Navigation));