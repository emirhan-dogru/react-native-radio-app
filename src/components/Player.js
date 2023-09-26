import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Video from 'react-native-video';
import MusicControl from 'react-native-music-control';
import Controls from './Controls';
import {observer, inject} from 'mobx-react';

const Player = props => {
  const [pause, setPause] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // MusicControl.enableBackgroundMode(true);
    // MusicControl.enableControl('play', false);
    // MusicControl.enableControl('pause', false);
    // MusicControl.enableControl('nextTrack', false);
    // MusicControl.on('play', onPlay);
    // MusicControl.on('pause', onPause);
  }, []);

  const onPlay = () => {
    // MusicControl.setNowPlaying({
    //   title: 'Süper FM',
    // });
    // MusicControl.enableControl('play', false);
    // MusicControl.enableControl('pause', true);
    setPause(false);
  };

  const onPause = () => {
    MusicControl.setNowPlaying({
      title: 'Süper FM',
    });
    MusicControl.enableControl('play', true);
    MusicControl.enableControl('pause', false);
    setPause(true);
  };

  const onLoadStart = () => {
    setLoading(true);
  };

  const onProgress = () => {
    if (loading) {
      setLoading(false);
    }
  };

  const onError = error => {
    props.PlayerStore.closePlayer();
  };

  if (props.PlayerStore.player == null) return <View></View>;
  return (
    <View style={style.container}>
      <Controls
        loading={loading}
        paused={pause}
        title={props.PlayerStore.player?.title}
        categoryName={props.PlayerStore.player?.categoryName}
        image={props.PlayerStore.player?.image}
        categoryCountry={props.PlayerStore.player?.country}
        onPressPlay={onPlay}
        onPressPause={onPause}
      />
      <Video
        onLoadStart={onLoadStart}
        onProgress={onProgress}
        paused={pause}
        onError={onError}
        playInBackground={true}
        source={{uri: props.PlayerStore.player?.url}}
      />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: '#272727',
    padding: 10,
    justifyContent: 'center',
    margin: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
});

export default inject('PlayerStore')(observer(Player));
