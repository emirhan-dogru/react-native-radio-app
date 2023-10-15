import {makeObservable, observable, action} from 'mobx';

class AdStore {
  adCounter = 10;
  radioCounter = 10;

  constructor() {
    makeObservable(this, {
      adCounter: observable,
      decrementCounter: action,
      resetCounter: action,
    });
  }

  decrementCounter() {
    this.adCounter -= 1;
  }

  resetCounter() {
    this.adCounter = 10;
  }

  decrementRadioCounter() {
    this.radioCounter -= 1;
  }

  resetRadioCounter() {
    this.radioCounter = 10;
  }
}

export default new AdStore();
