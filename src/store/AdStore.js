import {makeObservable, observable, action} from 'mobx';

class AdStore {
  adCounter = 10;

  constructor() {
    makeObservable(this, {
      adCounter: observable,
      decrementCounter: action,
      resetCounter: action,
    });
  }

  decrementCounter() {
    this.adCounter -= 1;
    console.log(this.adCounter);
  }

  resetCounter() {
    this.adCounter = 10;
  }
}

export default new AdStore();
