import React from 'react';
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
      bottom: 20,
      right: 10,
      left: 10,
      borderRadius: 10,
      backgroundColor: Color.primaryColor,
      padding: 10,
      justifyContent: 'center',
      marginBottom: 50,
    },
  });

  const { premium } = PremiumStore;

  if (PlayerStore.player == null) return <View></View>;
  
  return (
    <View style={style.container}>
      <Controls 
        data={PlayerStore?.player}
      />
      <Video
       source={{ uri: PlayerStore.player?.radio_url }} 
       paused={PlayerStore.getPause()} 
       onLoadStart={() => PlayerStore.setLoading(true)} 
       onLoad={() => PlayerStore.setLoading(false)} // Yükleme tamamlandığında setLoading(false)
       onProgress={({ currentTime, duration }) => { 
         if (currentTime > 0) PlayerStore.setLoading(false); 
       }}
       onError={(error) => {
         console.log('Video error:', error);
         PlayerStore.setLoading(false); // Hata durumunda loading'i kapat
       }}
       playInBackground={premium ? true : false} 
      />
    </View>
  );
};

export default inject('PlayerStore', 'PremiumStore')(observer(Player));