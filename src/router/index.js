import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import DrawerContent from '../components/shared/Drawer';
import DataStore from '../store/DataStore';
import {navigationRef} from '../config/NavigationService';
import {useTranslation} from 'react-i18next';
import ThemeStore from '../store/ThemeStore';
import ComponentBottomNavigator from '../components/shared/BottomNavigator';

const Stack = createNativeStackNavigator();
//const Tab = createMaterialTopTabNavigator();
const Tab = createBottomTabNavigator();
const HomeStackOptions = {
  headerShown: false,
};

const {premium} = DataStore;
const {currentMode} = ThemeStore;

import HomeIndex from '../screens/Home/index';
export const HomeStack = () => {
  return (
    <Stack.Navigator initalRouteName={'HomeIndex'}>
      <Stack.Screen
        name="HomeIndex"
        component={HomeIndex}
        options={HomeStackOptions}
      />
    </Stack.Navigator>
  );
};

import FilterIndex from '../screens/Filter';
import FilterDetail from '../screens/Filter/Detail';
import SearchIndex from '../screens/Search/index';

export const FilterStack = () => {
  return (
    <Stack.Navigator initalRouteName={'FilterIndex'}>
      <Stack.Screen
        name="FilterIndex"
        component={FilterIndex}
        options={HomeStackOptions}
      />
    </Stack.Navigator>
  );
};

import FavoriteIndex from '../screens/Favorite/';
export const FavoriteStack = () => {
  return (
    <Stack.Navigator initalRouteName={'FavoriteIndex'}>
      <Stack.Screen
        name="FavoriteIndex"
        component={FavoriteIndex}
        options={HomeStackOptions}
      />
    </Stack.Navigator>
  );
};

import SettingIndex from '../screens/Setting';
export const SettingStack = () => {
  return (
    <Stack.Navigator initalRouteName={'SettingIndex'}>
      <Stack.Screen
        name="SettingIndex"
        component={SettingIndex}
        options={HomeStackOptions}
      />
    </Stack.Navigator>
  );
};

const Drawer = createDrawerNavigator();
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      initialRouteName="HomeIndex">
      <Drawer.Screen
        name="BottomNavigator"
        options={HomeStackOptions}
        component={BottomNavigator}
      />
    </Drawer.Navigator>
  );
};

import TabBar from '../components/shared/Tabbar';

// const BottomNavigator = () => {
//   return (
//     <Tab.Navigator
//       initialRouteName={'HomeIndex'}
//       tabBar={props => <TabBar {...props} />}>
//       <Tab.Screen name={'Favorite'} component={FavoriteStack} />
//       <Tab.Screen name={'HomeIndex'} component={HomeStack} />
//       {!premium && <Tab.Screen name={'Premium'} component={() => <></>} />}
//     </Tab.Navigator>
//   );
// };

const BottomNavigator = () => {
  const {i18n} = useTranslation();
  return <ComponentBottomNavigator />;
};
import Paywall from '../screens/Paywall';

import Loader from '../components/shared/Loading';
import FullScreenControls from '../components/shared/FullScreenControls';

const AppNavigationContainer = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator>
        <Stack.Screen
          name="Loader"
          component={Loader}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={DrawerNavigator}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Paywall"
          component={Paywall}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SearchIndex"
          component={SearchIndex}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="FilterIndex"
          component={FilterIndex}
          options={HomeStackOptions}
        />
        <Stack.Screen
          name="FullScreenControls"
          component={FullScreenControls}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="FilterDetail"
          component={FilterDetail}
          options={HomeStackOptions}
        />
        <Stack.Screen
          name="SettingIndex"
          component={SettingIndex}
          options={HomeStackOptions}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigationContainer;
