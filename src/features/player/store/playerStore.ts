import {create} from 'zustand';
import TrackPlayer, {Track} from 'react-native-track-player';
import type {Station} from '@apptypes/station';

interface PlayerState {
  currentStation: Station | null;
  isPlaying: boolean;
  isLoading: boolean;
  isBuffering: boolean;
  error: string | null;
  playStation: (station: Station) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  stop: () => Promise<void>;
  togglePlayPause: () => Promise<void>;
  setIsPlaying: (playing: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setIsBuffering: (buffering: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentStation: null,
  isPlaying: false,
  isLoading: false,
  isBuffering: false,
  error: null,

  playStation: async (station: Station) => {
    set({isLoading: true, error: null, currentStation: station});
    try {
      await TrackPlayer.reset();
      const track: Track = {
        id: station.id,
        url: station.streamUrl,
        title: station.name,
        artist: (station.tags ?? []).slice(0, 2).join(', ') || station.country,
        artwork: station.imageUrl || undefined,
        isLiveStream: true,
      };
      await TrackPlayer.add(track);
      await TrackPlayer.play();
      set({isPlaying: true, isLoading: false});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to play station';
      set({error: message, isLoading: false, isPlaying: false});
    }
  },

  pause: async () => {
    try {
      await TrackPlayer.pause();
      set({isPlaying: false});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to pause';
      set({error: message});
    }
  },

  resume: async () => {
    try {
      await TrackPlayer.play();
      set({isPlaying: true});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to resume';
      set({error: message});
    }
  },

  stop: async () => {
    try {
      await TrackPlayer.stop();
      await TrackPlayer.reset();
      set({isPlaying: false, currentStation: null});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to stop';
      set({error: message});
    }
  },

  togglePlayPause: async () => {
    const {isPlaying} = get();
    if (isPlaying) {
      await get().pause();
    } else {
      await get().resume();
    }
  },

  setIsPlaying: (playing: boolean) => set({isPlaying: playing}),
  setIsLoading: (loading: boolean) => set({isLoading: loading}),
  setIsBuffering: (buffering: boolean) => set({isBuffering: buffering}),
  setError: (error: string | null) => set({error}),
}));
