import {observable, action, makeAutoObservable} from 'mobx';
import Db from '../config/Db';
import AsyncStorage from '@react-native-async-storage/async-storage';

class DataStore {
  premium = false;
  country = '';
  chanells = [];
  chanellsLoading = true;

  playerShown = true;

  category = [];
  categoryLoading = true;

  favorite = [];
  favoriteLoading = true;

  newVersion = false;
  currentVersion = '';
  googlePlayUrl = '';
  instagramUrl = '';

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

  getFavoriteStorage = async () => {
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    this.favorite = favoriteChanell;
    //console.log(this.favorite);
  };

  likeOrDislike = async item => {
    //console.log(item);
    const index = this.favorite.findIndex(channel => channel.id === item.id);
    let updatedFavorites = [];
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    const favorites = favoriteChanell;
    if (index !== -1) {
      updatedFavorites = [...favorites];
      updatedFavorites.splice(index, 1);
    } else {
      updatedFavorites = [...favorites, item];
    }

    this.saveFavoriteStorage(updatedFavorites);
    this.favorite = updatedFavorites;
  };

  saveFavoriteStorage = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('favorite-chanell', jsonValue);
    } catch (e) {
      // saving error
      console.log(e.message);
    }
  };
  getFavorite() {
    return this.favorite;
  }
}

const dataStore = new DataStore();
dataStore.getFavoriteStorage();
export default dataStore;
