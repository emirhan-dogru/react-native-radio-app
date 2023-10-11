import {observable, action, makeAutoObservable, autorun} from 'mobx';

class ConfigStore {
  homeLoading = true;
  filterLoading = true;
  favoriteLoading = true;
  loaded = false;

  constructor() {
    makeAutoObservable(this, {
      homeLoading: observable,
      filterLoading: observable,
      favoriteLoading: observable,
      loadingComplated: action,
      homeLoadingComplated: action,
      filterLoadingComplated: action,
      favoriteLoadingComplated: action,
    });
    autorun(() => {
      if (this.loadingComplated()) {
        this.loaded = true;
        console.log('ok');
      }
    });
  }

  loadingComplated() {
    if (!this.homeLoading && !this.filterLoading && !this.favoriteLoading) {
      return true;
    } else {
      return false;
    }
  }

  homeLoadingComplated() {
    this.homeLoading = false;
    console.log('home : ' + this.homeLoading);
  }

  filterLoadingComplated() {
    this.filterLoading = false;
    console.log('filter : ' + this.filterLoading);
  }

  favoriteLoadingComplated() {
    this.favoriteLoading = false;
    console.log('favorite : ' + this.favoriteLoading);
  }
}

export default new ConfigStore();
