import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import DrawerContent from '../components/shared/Drawer';

const Stack = createNativeStackNavigator();
const Bottom = createBottomTabNavigator();
const Tab = createMaterialTopTabNavigator();
const HomeStackOptions = {
  headerShown: false,
};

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
// import Login from '../screens/Auth/login';
// import Register from '../screens/Auth/register';

// export const AuthStack = () => {
//   return (
//     <Stack.Navigator initalRouteName={'Login'}>
//       <Stack.Screen name="Login" component={Login} options={HomeStackOptions} />
//       <Stack.Screen
//         name="Register"
//         component={Register}
//         options={HomeStackOptions}
//       />
//     </Stack.Navigator>
//   );
// };

import TabBar from '../components/shared/Tabbar';

const BottomNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={'HomeIndex'}
      tabBar={props => <TabBar {...props} />}>
      <Tab.Screen name={'HomeIndex'} component={HomeStack} />
      <Tab.Screen name={'Category'} component={FilterStack} />
      <Tab.Screen name={'Favorite'} component={FavoriteStack} />
    </Tab.Navigator>
  );
};

// const BottomNavigator = () => {
//   return (
//     <Tab.Navigator
//       initialRouteName={'HomeIndex'}
//       screenOptions={{
//         tabBarActiveTintColor: '#fff',
//         tabBarStyle: {
//           backgroundColor: '#000',
//           opacity: 0.8,
//           position: 'absolute',
//           borderTopWidth: 0,
//           elevation: 0,
//           height: 60,
//           paddingHorizontal: 30,
//         },
//         headerShown: false,
//       }}>
//       <Tab.Screen
//         name={'HomeIndex'}
//         component={HomeStack}
//         options={{
//           tabBarLabel: 'Ana sayfa',
//           tabBarIcon: ({color, size}) => (
//             <Icon
//               name="home"
//               color={color}
//               size={size}
//               style={{marginTop: 10}}
//             />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name={'Search'}
//         component={FilterStack}
//         options={{
//           tabBarLabel: 'Ara',

//           tabBarIcon: ({color, size}) => (
//             <Icon
//               name="search"
//               color={color}
//               size={size}
//               style={{marginTop: 10}}
//             />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name={'Favorite'}
//         component={AuthStack}
//         options={{
//           tabBarLabel: 'Favoriler',

//           tabBarIcon: ({color, size}) => (
//             <Icon
//               name="heart"
//               color={color}
//               size={size}
//               style={{marginTop: 10}}
//             />
//           ),
//         }}
//       />
//     </Tab.Navigator>
//   );
// };

import Loader from '../components/shared/Loading';
import Paywall from '../screens/Paywall';
import Home from '../screens/Home/index';

const AppNavigationContainer = () => {
  return (
    <NavigationContainer>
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
