import { makeAutoObservable } from 'mobx'
import showAds from "../components/Ads/InterstitialAds";
import { PlayerStore } from './Player';
import { PremiumStore } from './Premium';

class Adverts {

  ads = 5;
  adsInterval;
  adsCounter = 600;
  counting = false;

  constructor() {
    makeAutoObservable(this);
  }

  checkAds = (rawerd_id, customNumber = 3) => {
    const randomNumber = Math.floor(Math.random() * customNumber) + 1;
    this.ads -= randomNumber;
    if (this.ads <= 0) {
      PlayerStore.Pause();
      showAds(rawerd_id);
      this.ads = 20;
    }
  }

  changeCounter() {
    this.adsCounter -= 1
    if (this.adsCounter < 1) {
      PlayerStore.Pause();
      showAds("ca-app-pub-7806664132415144/3597835127");
      this.adsCounter = 600;
    }
  }


  startCountDown() {
    if (PremiumStore.premium === false && this.counting === false) {
      this.counting = true;
      this.adsInterval = setInterval(() => {
        if (this.adsCounter > 0) {
          this.changeCounter()
        }
      }, 1000)
    }
  }
  

  pauseCountdown() {
    clearInterval(this.adsInterval);
    this.counting = false;
  }




}

export const AdvertsStore = new Adverts();