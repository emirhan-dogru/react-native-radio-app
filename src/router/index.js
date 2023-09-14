import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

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

import Login from '../screens/Auth/login';
import Register from '../screens/Auth/register';

export const AuthStack = () => {
  return (
    <Stack.Navigator initalRouteName={'Login'}>
      <Stack.Screen name="Login" component={Login} options={HomeStackOptions} />
      <Stack.Screen
        name="Register"
        component={Register}
        options={HomeStackOptions}
      />
    </Stack.Navigator>
  );
};

import AuthMiddleware from '../middlewares/Auth';
const AppNavigationContainer = () => {
  return (
    <NavigationContainer>
      <HomeStack />
    </NavigationContainer>
  );
};

export default AppNavigationContainer;
