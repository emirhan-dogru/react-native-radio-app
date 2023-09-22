import React from 'react';
import {SafeAreaView, View} from 'react-native';
import Router from './src/router';
import Player from './src/components/Player';
import {Provider} from 'mobx-react';
import Store from './src/store';

const App = () => {
  return (
    <View style={{flex: 1}}>
      <Provider {...Store}>
        <Router />
        <Player />
      </Provider>
    </View>
  );
};

export default App;
