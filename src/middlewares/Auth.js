import React, {useEffect, useState} from 'react';
import {SafeAreaView, View} from 'react-native';
import auth from '@react-native-firebase/auth';
import {HomeStack, AuthStack} from '../router';

const AuthMiddleware = () => {
  const [isSignedIn, setisSignedIn] = useState(false);

  useEffect(() => {
    auth().onAuthStateChanged(user => {
      if (user) {
        setisSignedIn(true);
      } else {
        setisSignedIn(false);
      }
    });
  }, []);

  return (
    <View style={{flex: 1}}>{isSignedIn ? <HomeStack /> : <AuthStack />}</View>
  );
};

export default AuthMiddleware;
