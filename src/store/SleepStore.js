import {observable, action, makeAutoObservable, reaction} from 'mobx';
import PlayerStore from './PlayerStore';

class SleepStore {
  sleepInterval;
  sleepCounter = null;
  sleepCounting = false;

  constructor() {
    makeAutoObservable(this, {
      player: observable,
      savePlayer: action,
      getPlayer: action,
    });

    reaction(
      () => ({
        sleepCounter: this.sleepCounter,
      }),
      ({sleepCounter}) => {
        if (sleepCounter !== null) {
          this.startCountdown();
        }
      },
    );
  }

  addSleepTime(time) {
    if (this.sleepCounter === null) {
      this.sleepCounter = time;
    } else {
      this.sleepCounter += time;
    }
  }
  removeSleepTime() {
    this.sleepCounter = null;
  }
  startCountdown = () => {
    if (!this.sleepCounting) {
      this.sleepInterval = setInterval(() => {
        console.log(this.sleepCounter);
        if (this.sleepCounter === null) {
          clearInterval(this.sleepInterval);
          this.sleepCounting = false;
          this.pause = true;
        }
        if (this.sleepCounter > 0) {
          this.sleepCounter--;
          // Burada belirtilmeyen 'updateCounter' fonksiyonunu nasıl kullanacağınıza dikkat edin
        } else if (this.sleepCounter === 0) {
          clearInterval(this.sleepInterval);
          PlayerStore.setPause(true);
          this.sleepCounting = false;
          this.pause = true;
        }
      }, 1000);
      this.sleepCounting = true;
    }
  };

  pauseCountdown() {
    clearInterval(this.sleepInterval);
    this.sleepCounting = false;
  }
}

export default new SleepStore();
