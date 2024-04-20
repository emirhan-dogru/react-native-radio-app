import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Video from 'react-native-video';
import Controls from './Controls';
import {observer, inject} from 'mobx-react';
import { Color } from '../../GlobalStyles';

const Player = ({PlayerStore , PremiumStore}) => {

  const style = StyleSheet.create({
    container: {
      display: PlayerStore.PlayerBarStatus() ? 'flex' : 'none',
      position: 'absolute',
      bottom: 10,
      right: 10,
      left: 10,
      borderRadius : 10,
      backgroundColor: Color.darkPrimaryColor,
      padding: 10,
      justifyContent: 'center',
      marginBottom: 50,
    },
  });

  const { premium } = PremiumStore

  if (PlayerStore.player == null) return <View></View>;
  return (
    <View style={style.container}>
      <Controls
        data={PlayerStore?.player}
      />
      <Video
        onLoadStart={() =>PlayerStore.setLoading(true)}
        onProgress={() =>PlayerStore.setLoading(false)}
        paused={PlayerStore.getPause()}
        onError={() => console.log('hata radyo yüklenemedi!!!!!!')}
        playInBackground={premium ? true : false}
        source={{uri: PlayerStore.player?.radio_url}}
      />
    </View>
  );
};

export default inject('PlayerStore' , 'PremiumStore')(observer(Player));
