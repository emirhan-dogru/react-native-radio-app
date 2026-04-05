import TrackPlayer, {Event} from 'react-native-track-player';

export async function PlaybackService() {
  TrackPlayer.addEventListener(Event.RemotePause, async () => {
    try {
      await TrackPlayer.pause();
    } catch (error) {
      if (__DEV__) console.error('RemotePause error:', error);
    }
  });

  TrackPlayer.addEventListener(Event.RemotePlay, async () => {
    try {
      await TrackPlayer.play();
    } catch (error) {
      if (__DEV__) console.error('RemotePlay error:', error);
    }
  });

  TrackPlayer.addEventListener(Event.RemoteStop, async () => {
    try {
      await TrackPlayer.stop();
    } catch (error) {
      if (__DEV__) console.error('RemoteStop error:', error);
    }
  });

  TrackPlayer.addEventListener(Event.RemoteDuck, async event => {
    try {
      if (event.paused) {
        await TrackPlayer.pause();
      } else if (event.permanent) {
        await TrackPlayer.stop();
      } else {
        await TrackPlayer.play();
      }
    } catch (error) {
      if (__DEV__) console.error('RemoteDuck error:', error);
    }
  });
}
