import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStackOptions = {
  headerShown: false,
};

import HomeIndex from '../screens/Home/index';
import SearchIndex from '../screens/Search/index';
export const HomeStack = () => {
  return (
    <Stack.Navigator initalRouteName={'HomeIndex'}>
      <Stack.Screen
        name="HomeIndex"
        component={HomeIndex}
        options={HomeStackOptions}
      />
      <Stack.Screen
        name="SearchIndex"
        component={SearchIndex}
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

import Filter from '../screens/Filter';
const BottomNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={'HomeIndex'}
      screenOptions={{
        tabBarActiveTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#000',
          opacity: 0.8,
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
          height: 60,
          paddingHorizontal: 30,
        },
        headerShown: false,
        // tabBarBackground: () => (
        //   <View style={{flex: 1}}>
        //     <LinearGradient
        //       start={{x: 1, y: 0}}
        //       end={{x: 1, y: 1}}
        //       locations={[0, 0.5, 0.6]}
        //       colors={['#1212', '#001']}
        //       style={{height: '100%'}}
        //     />
        //   </View>
        // ),
      }}>
      <Tab.Screen
        name={'HomeIndex'}
        component={HomeStack}
        options={{
          tabBarLabel: 'Ana sayfa',
          tabBarIcon: ({color, size}) => (
            <Icon
              name="home"
              color={color}
              size={size}
              style={{marginTop: 10}}
            />
          ),
        }}
      />
      <Tab.Screen
        name={'Search'}
        component={Filter}
        options={{
          tabBarLabel: 'Ara',

          tabBarIcon: ({color, size}) => (
            <Icon
              name="search"
              color={color}
              size={size}
              style={{marginTop: 10}}
            />
          ),
        }}
      />
      <Tab.Screen
        name={'Favorite'}
        component={AuthStack}
        options={{
          tabBarLabel: 'Favoriler',

          tabBarIcon: ({color, size}) => (
            <Icon
              name="heart"
              color={color}
              size={size}
              style={{marginTop: 10}}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

import AuthMiddleware from '../middlewares/Auth';
import {Text, View} from 'react-native';

const AppNavigationContainer = () => {
  return (
    <NavigationContainer>
      <BottomNavigator />
    </NavigationContainer>
  );
};

export default AppNavigationContainer;
