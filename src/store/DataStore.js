import {observable, action, makeAutoObservable, autorun} from 'mobx';
import Db from '../config/Db';

class DataStore {
  chanells = [];
  chanellsLoading = true;

  category = [];
  categoryLoading = true;

  favorite = [];
  favoriteLoading = true;

  newVersion = false;
  currentVersion = '';
  googlePlayUrl = '';

  constructor() {
    makeAutoObservable(this, {
      chanells: observable,
      chanellsLoading: observable,
      category: observable,
      categoryLoading: observable,
      favorite: observable,
      favoriteLoading: observable,
      newVersion: observable,
      loadChanells: action,
      loadComplated: action,
    });
  }

  loadChanells() {
    Db.ref('/chanells')
      .once('value')
      .then(snapshot => {
        var chanell = [];
        snapshot.forEach(items => {
          items.forEach(item => {
            chanell.push({...item.val(), id: item.key});
          });
        });

        this.chanells = chanell;
      })
      .then(() => {
        this.chanellsLoading = false;
      });
  }

  loadComplated() {
    if (!this.chanellsLoading) {
      return true;
    } else {
      return false;
    }
  }
}

export default new DataStore();
