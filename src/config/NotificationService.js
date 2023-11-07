import React, {useEffect} from 'react';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';
import PushNotification, {Importance} from 'react-native-push-notification';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotificationService = () => {
  useEffect(() => {
    firebase
      .messaging()
      .registerDeviceForRemoteMessages()
      .then(res => console.log(res))
      .catch(e => console.log(e));
    firebase
      .messaging()
      .hasPermission()
      .then(enabled => {
        firebase
          .messaging()
          .getToken()
          .then(token => console.log(token));
      });
    messaging().onMessage(data => {
      console.log(data);
    });
  }, []);

  return <></>;
};

export default NotificationService;
