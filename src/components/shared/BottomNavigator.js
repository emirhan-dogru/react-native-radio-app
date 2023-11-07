import React from 'react';
import {useTranslation} from 'react-i18next';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FavoriteIndex from '../../screens/Favorite/';
import HomeIndex from '../../screens/Home/index';
import {observer, inject} from 'mobx-react';
import Paywall from '../../screens/Paywall';

const BottomNavigator = ({DataStore, ThemeStore}) => {
  const {currentMode} = ThemeStore;
  const {i18n} = useTranslation();
  const Stack = createNativeStackNavigator();
  const Tab = createBottomTabNavigator();
  const {premium} = DataStore;

  const HomeStackOptions = {
    headerShown: false,
  };

  const FavoriteStack = () => {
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

  const HomeStack = () => {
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

  return (
    <Tab.Navigator
      initialRouteName={'HomeIndex'}
      screenOptions={{
        tabBarStyle: {
          backgroundColor: currentMode === 'light' ? '#fff' : '#222E35',
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
          height: 60,
          paddingHorizontal: 30,
        },
        headerShown: false,
      }}
      tabBarOptions={{
        activeTintColor: '#FF8F00',
        inactiveTintColor: currentMode === 'light' ? 'gray' : '#fdb456',
        labelStyle: {
          position: 'absolute',
          height: 27,
          borderTopWidth: 0,
          elevation: 0,
          fontSize: 13, // Yazı boyutu
          fontFamily: 'Roboto-Medium', // Kullandığınız özel font ailesi
        },
      }}>
      <Tab.Screen
        name={'Favorite'}
        component={FavoriteStack}
        options={{
          headerShown: false,
          tabBarLabel: i18n.language === 'tr' ? 'Favoriler' : 'Favorites',
          tabBarIcon: ({color, size}) => (
            <MaterialIcon
              name="star"
              size={size}
              color={color}
              style={{
                position: 'absolute',
                height: 45,
                borderTopWidth: 0,
                elevation: 0,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name={'HomeIndex'}
        component={HomeStack}
        options={{
          headerShown: false,
          tabBarLabel: i18n.language === 'tr' ? 'Ana sayfa' : 'Homepage',
          tabBarIcon: ({color, size}) => (
            <MaterialIcon
              name="home"
              size={size}
              color={color}
              style={{
                position: 'absolute',
                height: 45,
                borderTopWidth: 0,
                elevation: 0,
              }}
            />
          ),
        }}
      />
      {!premium && (
        <Tab.Screen
          name={'Premium'}
          component={Paywall}
          options={{
            headerShown: false,
            tabBarLabel: 'Premium',
            tabBarIcon: ({color, size}) => (
              <MaterialIcon
                name="progress-star"
                size={size}
                color={color}
                style={{
                  position: 'absolute',
                  height: 45,
                  borderTopWidth: 0,
                  elevation: 0,
                }}
              />
            ),
          }}
        />
      )}
    </Tab.Navigator>
  );
};

export default inject('ThemeStore', 'DataStore')(observer(BottomNavigator));
