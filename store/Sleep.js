import { makeAutoObservable } from 'mobx';
import { PlayerStore } from './Player'
import { PremiumStore } from './Premium';

class Sleep {
  sleepCounter = 0;
  sleepInterval;
  counting = false;

  constructor() {
    makeAutoObservable(this);
  }

  addSleepTime(time) {
    if (this.sleepCounter === 0) {
      this.sleepCounter = time;
      this.StartCountDown();
    } else {
      this.sleepCounter += time;
    }
  }

  changeCounter() {
    this.sleepCounter -= 1
    if (this.sleepCounter < 1) {
      PlayerStore.Pause();
      this.removeSleepTime();
      clearInterval(this.sleepInterval);
      this.counting = false;
    }
  }

  StartCountDown = () => {
    if (PremiumStore.premium === true && this.counting === false) {
      this.counting = true;
      this.sleepInterval = setInterval(() => {
        if (this.sleepCounter > 0) {
          this.changeCounter()
        }
      }, 1000)
    }

  }

  removeSleepTime() {
    this.sleepCounter = 0;
    clearInterval(this.sleepInterval);
    this.counting = false;
  }

}

export const SleepStore = new Sleep();
