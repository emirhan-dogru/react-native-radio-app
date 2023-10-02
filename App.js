import React, {useEffect, useState} from 'react';
import {SafeAreaView, View, Text} from 'react-native';
import Store from './src/store';
import {Provider} from 'mobx-react';
import Router from './src/router';
import Player from './src/components/Player';
import NetInfo from '@react-native-community/netinfo';
import {enableNetwork, disableNetwork} from './src/config/DbConnection';
import NetworkError from './src/components/shared/networkError';

const App = () => {
  const [netWork, setNetworkStatus] = useState(true);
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
    checkInternetConnection();
  }, []);
  return (
    <View style={{flex: 1}}>
      <Provider {...Store}>
        {!netWork ? (
          <NetworkError />
        ) : (
          <>
            <Router />
            <View style={{backgroundColor: '#CFD8DC'}}>
              <Player />
            </View>
          </>
        )}
      </Provider>
    </View>
  );
};

export default App;
