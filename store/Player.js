import { makeAutoObservable, reaction } from 'mobx';
import { AdvertsStore } from './Adverts';
import Adverts from '../middleware/Adverts'
import { DataStore } from './Data';
class Player {
  player = null;
  pause = false;
  loading = true;
  isShowBar = false;

  constructor() {
    makeAutoObservable(this);

    reaction(
      () => ({
        player: this.player,
        pause: this.pause,
        loading: this.loading
      }),
      ({ player, pause, loading }) => {
        if (player !== null && pause === false && loading === false) {
          AdvertsStore.startCountDown();
        }
        else {
          AdvertsStore.pauseCountdown();
        }
      },
    );
  }

  getPlayer = () => {
    return this.player;
  };

  savePlayer = ({ item, index }) => {
    this.Play();
    this.player = { ...item };
    this.currentRadioIndex = index;
    Adverts("ca-app-pub-7806664132415144/3597835127");
    DataStore.saveLastChanell({...item});
  };

  closePlayer = () => {
    this.player = null;
  };

  Pause() {
    this.pause = true;
  }

  Play() {
    this.pause = false;
  }

  getPause() {
    return this.pause
  }

  showBar() {
    this.isShowBar = true;
  }

  hideBar() {
    this.isShowBar = false;
  }

  PlayerBarStatus() {
    return this.isShowBar;
  }

  setLoading(value) {
    this.loading = value;
  }

  isLoading() {
    return this.loading;
  }

}

export const PlayerStore = new Player();
