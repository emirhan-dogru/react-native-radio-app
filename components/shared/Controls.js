import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { convertFirstLetterToUpperCase } from '../../helper/helper';
import { observer, inject } from 'mobx-react';
import { navigate } from '../../helper/Navigation';
import MusicControl from 'react-native-music-control';
import { Color } from '../../GlobalStyles';

const Controls = ({
  DataStore,
  PlayerStore,
  data
}) => {
  const pause = PlayerStore.getPause();

  // Basic Controls
MusicControl.enableControl('play', false)
MusicControl.enableControl('pause', false)
MusicControl.enableControl('stop', false)
MusicControl.enableControl('nextTrack', false)
MusicControl.enableControl('previousTrack', false)

// Changing track position on lockscreen
MusicControl.enableControl('changePlaybackPosition', true)

// Seeking
MusicControl.enableControl('seekForward', false) // iOS only
MusicControl.enableControl('seekBackward', false) // iOS only
MusicControl.enableControl('seek', false) // Android only
MusicControl.enableControl('skipForward', false)
MusicControl.enableControl('skipBackward', false)

// Android Specific Options
MusicControl.enableControl('setRating', false)
MusicControl.enableControl('volume', true) // Only affected when remoteVolume is enabled
MusicControl.enableControl('remoteVolume', false)
// Always allow user to close notification on swipe
MusicControl.enableControl('closeNotification', true, { when: 'always' })

// Default - Allow user to close notification on swipe when audio is paused
MusicControl.enableControl('closeNotification', true, { when: 'paused' })

// Never allow user to close notification on swipe
MusicControl.enableControl('closeNotification', true, { when: 'never' })


  MusicControl.setNowPlaying({
    state: MusicControl.STATE_PLAYING,
    title: data?.radio_name,
    artwork: data?.radio_image, // URL or RN's image require()
    artist: data?.country_name,
    album: 'Thriller',
    genre: data?.genre,
    duration: 294, // (Seconds)
    description: '', // Android Only
    color: 0xffffff, // Android Only - Notification Color
    colorized: true, // Android 8+ Only - Notification Color extracted from the artwork. Set to false to use the color property instead
    date: '1983-01-02T00:00:00Z', // Release Date (RFC 3339) - Android Only
    rating: 84, // Android Only (Boolean or Number depending on the type)
    notificationIcon: 'my_custom_icon', // Android Only (String), Android Drawable resource name for a custom notification icon
    isLiveStream: true, // iOS Only (Boolean), Show or hide Live Indicator instead of seekbar on lock screen for live streams. Default value is false.
  })

  useEffect(() => {
    MusicControl.enableBackgroundMode(true);

    // on iOS, pause playback during audio interruptions (incoming calls) and resume afterwards.
    // As of {{ INSERT NEXT VERSION HERE}} works for android aswell.
    MusicControl.handleAudioInterruptions(true);

  }, [])

  return (
    <Pressable
      style={style.container}
      onPress={() => {
        DataStore.playerShown = false;
        navigate('Radio', {
          data
        });
      }}>
      <View style={style.right}>
        <View style={style.image_content}>
          <Image
            style={style.image}
            source={{
              uri: data.radio_image,
            }}
          />
        </View>
        <View style={style.desc_content}>
          <Text style={style.title}>{data.radio_name}</Text>
          <Text style={style.description}>
            {convertFirstLetterToUpperCase(data.genre)}
          </Text>
        </View>
      </View>

      <View style={style.left}>
        {/* {PlayerStore.isLoading() && <ActivityIndicator color={'#fff'} />}
        {!PlayerStore.isLoading() && (
          <View style={style.playbar}>
            <TouchableOpacity onPress={() => {
              PlayerStore.getPause() ? PlayerStore.Play() : PlayerStore.Pause()
            }}>
              {pause ? (
                <Icon name="play" color={'#fff'} size={25} />
              ) : (
                <Icon name="pause" color={'#fff'} size={25} />
              )}
            </TouchableOpacity>
          </View>
        )} */}
        <View style={style.btnItem}>
                    <Pressable
                      android_ripple={{ color: '#ccc', borderless: true }}
                      onPress={() => {
                        PlayerStore.getPause() ? PlayerStore.Play() : PlayerStore.Pause()
                      } }>
                      {pause ? (
                        <MCIcon
                          name="play"
                          size={25}
                          style={[
                            style.icon,
                            {
                              backgroundColor: Color.white0
                            },
                          ]}
                          color={Color.primaryColor}
                        />
                      ) : (
                        <MCIcon
                          name="pause"
                          size={25}
                          style={[
                            style.icon,
                            {
                              backgroundColor: Color.white0
                            },
                          ]}
                          color={Color.primaryColor}
                        />
                      )}
                    </Pressable>
        
                    {PlayerStore.isLoading() && (
                      <ActivityIndicator
                        color={'#fff'}
                        size={45}
                        style={style.indacator}
                      />
                    )}
                  </View>
      </View>
    </Pressable>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    flex: 5,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 3,
    resizeMode: 'contain',
  },
  desc_content: {
    paddingLeft: 15,
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Roboto-Bold',
    color: '#fff',
  },
  description: {
    fontFamily: 'Roboto-Light',
    color: '#fff',
  },
  left: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
    marginRight: 5,
    alignItems: 'center',
  },
  playbar: {},
  icon: {
    padding : 3,
    borderRadius: 100,
  },
  indacator: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    position: 'absolute',
  },
});

export default inject('DataStore', 'PlayerStore')(observer(Controls));
