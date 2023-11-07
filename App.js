import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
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
  }, []);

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
