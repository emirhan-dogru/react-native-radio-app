import React from 'react';
import {SafeAreaView} from 'react-native';
import Router from './src/router';
import Player from './src/components/Player';
import {Provider} from 'mobx-react';
import Store from './src/store';

const App = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <Provider {...Store}>
        <Router />
        <Player />
      </Provider>
    </SafeAreaView>
  );
};

export default App;
