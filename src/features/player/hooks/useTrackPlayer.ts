import {useEffect, useRef} from 'react';
import TrackPlayer, {
  Capability,
  AppKilledPlaybackBehavior,
  Event,
  useTrackPlayerEvents,
  State,
} from 'react-native-track-player';
import {usePlayerStore} from '../store/playerStore';

let isSetup = false;

export function useTrackPlayerSetup() {
  const setupDone = useRef(false);

  useEffect(() => {
    if (setupDone.current || isSetup) {
      return;
    }

    async function setup() {
      try {
        await TrackPlayer.setupPlayer({
          autoHandleInterruptions: true,
        });

        await TrackPlayer.updateOptions({
          capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
          compactCapabilities: [Capability.Play, Capability.Pause],
          android: {
            appKilledPlaybackBehavior:
              AppKilledPlaybackBehavior.ContinuePlayback,
          },
        });

        isSetup = true;
        setupDone.current = true;
      } catch (error) {
        if (__DEV__) {
          console.error('TrackPlayer setup failed:', error);
        }
        setupDone.current = false;
      }
    }

    setup();
  }, []);
}

export function useTrackPlayerSync() {
  const {setIsPlaying, setIsLoading, setIsBuffering, setError} =
    usePlayerStore();

  useTrackPlayerEvents(
    [Event.PlaybackState, Event.PlaybackError],
    event => {
      if (event.type === Event.PlaybackError) {
        setError('Playback error occurred');
        setIsPlaying(false);
        setIsLoading(false);
        setIsBuffering(false);
        return;
      }

      if (event.type === Event.PlaybackState) {
        switch (event.state) {
          case State.Playing:
            setIsPlaying(true);
            setIsLoading(false);
            setIsBuffering(false);
            break;
          case State.Paused:
            setIsPlaying(false);
            setIsBuffering(false);
            break;
          case State.Buffering:
          case State.Loading:
            setIsBuffering(true);
            setIsLoading(true);
            break;
          case State.Stopped:
          case State.None:
            setIsPlaying(false);
            setIsLoading(false);
            setIsBuffering(false);
            break;
        }
      }
    },
  );
}
