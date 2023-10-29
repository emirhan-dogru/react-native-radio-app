import {observable, action, makeAutoObservable, reaction} from 'mobx';

class PlayerStore {
  player = null;
  pause = true;
  loading = true;
  interval;
  counter = 600;
  counting = false;

  constructor() {
    makeAutoObservable(this, {
      player: observable,
      savePlayer: action,
      getPlayer: action,
    });

    reaction(
      () => ({
        player: this.player,
        pause: this.pause,
        loading: this.loading,
      }),
      ({player, pause, loading}) => {
        if (player !== null && pause !== true && loading !== true) {
          this.startCountdown();
        }
        if (player === null || pause === true || loading === true) {
          this.pauseCountdown();
        }
      },
    );
  }

  getPlayer = () => {
    return this.player;
  };

  savePlayer = ({item}) => {
    this.player = {...item};
  };

  closePlayer = () => {
    this.player = null;
  };

  setPause(data) {
    this.pause = data;
  }

  startCountdown = () => {
    if (!this.counting) {
      this.interval = setInterval(() => {
        console.log(this.counter);
        if (this.counter > 0) {
          this.counter--;
          // Burada belirtilmeyen 'updateCounter' fonksiyonunu nasıl kullanacağınıza dikkat edin
        } else if (this.counter === 0) {
          clearInterval(this.interval);
          this.counting = false;
          this.pause = true;
        }
      }, 1000);
      this.counting = true;
    }
  };

  pauseCountdown() {
    clearInterval(this.interval);
    this.counting = false;
  }
}

export default new PlayerStore();
