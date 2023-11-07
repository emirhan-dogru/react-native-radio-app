import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Video from 'react-native-video';
import MusicControl from 'react-native-music-control';
import Controls from './Controls';
import {observer, inject} from 'mobx-react';
import {reaction} from 'mobx';
import {
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const Player = ({PlayerStore, AdStore, DataStore}) => {
  const [pause, setPause] = useState(false);
  const [loading, setLoading] = useState(true);
  const premium = DataStore.premium;

  useEffect(() => {
    // MusicControl.enableBackgroundMode(true);
    // MusicControl.enableControl('play', false);
    // MusicControl.enableControl('pause', false);
    // MusicControl.enableControl('nextTrack', false);
    // MusicControl.on('play', onPlay);
    // MusicControl.on('pause', onPause);
    reaction(
      () => ({
        counter: PlayerStore.counter,
        pause: PlayerStore.pause,
      }),
      ({counter, pause}) => {
        if (counter === 0 && pause && !premium) {
          const reward_id = 'ca-app-pub-7806664132415144/7147900301';
          showAds(reward_id, (counterRefresh = true));
        }

        if (pause) {
          setPause(true);
        } else {
          setPause(false);
        }
      },
    );
  }, []);

  useEffect(() => {
    PlayerStore.pause = pause;
  }, [pause]);

  useEffect(() => {
    PlayerStore.loading = loading;
  }, [loading]);

  const showAds = async (reward_id, counterRefresh) => {
    const adUnitId = reward_id;
    console.log(reward_id);

    const rewarded = RewardedAd.createForAdRequest(adUnitId, {
      requestNonPersonalizedAdsOnly: true,
      keywords: ['mobil uygulama indir'],
    });

    const unsubscribeLoaded = rewarded.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        rewarded.show();
        setPause(true);
      },
    );
    const unsubscribeEarned = rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      reward => {
        console.log('User earned reward of ', reward);
        if (counterRefresh) {
          PlayerStore.counter = 600;
        }

        PlayerStore.pause = false;
        setPause(false);
      },
    );

    // Start loading the rewarded ad straight away
    rewarded.load();

    // Unsubscribe from events on unmount
    return () => {
      unsubscribeLoaded();
      unsubscribeEarned();
    };
  };

  const RadioBreakads = () => {
    AdStore.decrementRadioCounter();
    console.log(AdStore.radioCounter);
    if (AdStore.radioCounter < 1 && !premium) {
      const reward_id = 'ca-app-pub-7806664132415144/3988557950';
      showAds(reward_id, (counterRefresh = false));

      AdStore.resetRadioCounter();
    }
  };

  const onPlay = () => {
    // MusicControl.setNowPlaying({
    //   title: 'Süper FM',
    // });
    // MusicControl.enableControl('play', false);
    // MusicControl.enableControl('pause', true);
    setPause(false);
  };

  const onPause = () => {
    // MusicControl.setNowPlaying({
    //   title: 'Süper FM',
    // });
    // MusicControl.enableControl('play', true);
    // MusicControl.enableControl('pause', false);
    setPause(true);
  };

  const onLoadStart = () => {
    setLoading(true);
    setPause(false);
  };

  const onProgress = () => {
    if (loading) {
      setLoading(false);
      PlayerStore.loading = false;
      RadioBreakads();
    }
  };

  const onError = error => {
    PlayerStore.closePlayer();
  };

  const style = StyleSheet.create({
    container: {
      display: DataStore.playerShown ? 'flex' : 'none',
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: 0,
      backgroundColor: '#d36c28',
      padding: 10,
      justifyContent: 'center',
      //margin: 10,
      marginBottom: 60,
      //borderRadius: 5,
    },
  });

  if (PlayerStore.player == null) return <View></View>;
  return (
    <View style={style.container}>
      <Controls
        loading={PlayerStore.loading}
        paused={PlayerStore.pause}
        title={PlayerStore.player?.title}
        categoryName={PlayerStore.player?.categoryName}
        image={PlayerStore.player?.image}
        categoryCountry={PlayerStore.player?.country}
        data={PlayerStore?.player}
        onPressPlay={onPlay}
        onPressPause={onPause}
      />
      <Video
        onLoadStart={onLoadStart}
        onProgress={onProgress}
        paused={pause}
        onError={onError}
        playInBackground={true}
        source={{uri: PlayerStore.player?.url}}
      />
    </View>
  );
};

export default inject('PlayerStore', 'AdStore', 'DataStore')(observer(Player));
