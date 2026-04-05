import {create} from 'zustand';
import TrackPlayer from 'react-native-track-player';

interface SleepTimerState {
  remainingSeconds: number;
  isActive: boolean;
  timerId: ReturnType<typeof setInterval> | null;
  startTimer: (minutes: number) => void;
  addTime: (minutes: number) => void;
  cancelTimer: () => void;
}

export const useSleepTimerStore = create<SleepTimerState>((set, get) => ({
  remainingSeconds: 0,
  isActive: false,
  timerId: null,

  startTimer: (minutes: number) => {
    const {timerId} = get();
    if (timerId) {
      clearInterval(timerId);
    }

    const totalSeconds = minutes * 60;
    const id = setInterval(() => {
      const state = get();
      if (state.remainingSeconds <= 1) {
        TrackPlayer.pause();
        if (state.timerId) {
          clearInterval(state.timerId);
        }
        set({remainingSeconds: 0, isActive: false, timerId: null});
      } else {
        set({remainingSeconds: state.remainingSeconds - 1});
      }
    }, 1000);

    set({remainingSeconds: totalSeconds, isActive: true, timerId: id});
  },

  addTime: (minutes: number) => {
    const {isActive, remainingSeconds} = get();
    if (isActive) {
      set({remainingSeconds: remainingSeconds + minutes * 60});
    } else {
      get().startTimer(minutes);
    }
  },

  cancelTimer: () => {
    const {timerId} = get();
    if (timerId) {
      clearInterval(timerId);
    }
    set({remainingSeconds: 0, isActive: false, timerId: null});
  },
}));
