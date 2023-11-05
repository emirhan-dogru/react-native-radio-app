import React, {useEffect, useState} from 'react';
import {SafeAreaView, View, AppState, Alert} from 'react-native';
import Store from './src/store';
import DataStore from './src/store/DataStore';
import {Provider} from 'mobx-react';
import Router from './src/router';
import Player from './src/components/Player';
import NetInfo from '@react-native-community/netinfo';
import {enableNetwork, disableNetwork} from './src/config/DbConnection';
import NetworkError from './src/components/shared/networkError';
import Purchases from 'react-native-purchases';
import {API_KEY, ENTITLEMENT_ID} from './src/constants';
import PushNotification from 'react-native-push-notification';

const checkUserActivity = async () => {
  console.log('burası çalışıyor');
  // Kullanıcının son etkileşim tarihini alın
  const lastInteractionDate = await AsyncStorage.getItem('lastInteractionDate');

  if (lastInteractionDate) {
    const lastInteractionTimestamp = new Date(lastInteractionDate).getTime();
    const currentTimestamp = new Date().getTime();
    //  const threeDaysInMilliseconds = 3 * 24 * 60 * 60 * 1000; // 3 gün süresi
    const threeDaysInMilliseconds = 5 * 1000;

    if (
      currentTimestamp - lastInteractionTimestamp >=
      threeDaysInMilliseconds
    ) {
      PushNotification.createChannel(
        {
          channelId: 'channel-id', // Kanal kimliği
          channelName: 'Channel Name', // Kanal adı
        },
        created => console.log(`Channel created: ${created}`),
      );
      // Kullanıcı 3 günden uzun süre etkileşimde bulunmadı, bildirim gönder
      PushNotification.localNotification({
        channelId: 'channel-id', // Kanal kimliği
        title: 'Uyarı',
        message: '3 günden beri aktif değilsiniz!',
      });
    }
  }
};

const App = () => {
  const [netWork, setNetworkStatus] = useState(true);
  console.disableYellowBox = true;
  const checkInternetConnection = () => {
    NetInfo.addEventListener(state => {
      if (state.isConnected) {
        enableNetwork();
        setNetworkStatus(true);
      } else {
        disableNetwork();
        setNetworkStatus(false);
      }
    });
  };
  useEffect(() => {
    Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
    Purchases.configure({
      apiKey: API_KEY,
      appUserID: null,
      observerMode: false,
      useAmazon: false,
    });
    checkInternetConnection();

    checkLicense();

    // saveLastOnlineDate();
  }, []);

  const saveLastOnlineDate = async () => {
    const currentDate = new Date();
    await AsyncStorage.setItem('lastInteractionDate', currentDate.toString());
  };

  const checkLicense = async () => {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      if (
        typeof customerInfo.entitlements.active[ENTITLEMENT_ID] !== 'undefined'
      ) {
        // Grant user "pro" access
        DataStore.premium = true;
      } else {
        DataStore.premium = false;
      }
    } catch (e) {
      // Error fetching purchaser info
      console.error(e);
    }
  };

  return (
    <View style={{flex: 1}}>
      <Provider {...Store}>
        {!netWork ? (
          <NetworkError />
        ) : (
          <>
            <Router />
            <Player />
          </>
        )}
      </Provider>
    </View>
  );
};

export default App;
