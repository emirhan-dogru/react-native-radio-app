import AsyncStorage from '@react-native-async-storage/async-storage';
import { makeAutoObservable } from 'mobx'
import { onDailyMessage } from '../bootstrapper/Notification';

class Data {

  currentCountryId = 0;
  refreshhomepageChanells = false;
  homepageChanells = [];
  favoriteChanells = [];

  constructor() {
    makeAutoObservable(this);
  }


  saveLastChanell = (item) => {
    try {
      const jsonValue = JSON.stringify(item);
      AsyncStorage.setItem('last-chanell', jsonValue);
      onDailyMessage(item);
    } catch (e) {
      // saving error
      console.log(e.message);
    }
  }

  getLastChanell = async () => {
    const value = await AsyncStorage.getItem('last-chanell');
    const lastChanell = JSON.parse(value) || [];
    return lastChanell;
  }

  getCountryId = async () => {
    const value = await AsyncStorage.getItem('current-country');
    if (value !== null && value > 0) {
      this.currentCountryId = value;
    }
    else {
      this.currentCountryId = 0;
    }
    return this.currentCountryId;
  }

  saveCountryId = id => {
    try {
      AsyncStorage.setItem('current-country', id);
      this.currentCountryId = id;
    } catch (e) {
      // saving error
      console.log(e.message);
    }
  };

  getFavorites = async () => {
    const value = await AsyncStorage.getItem('favorite-chanell');
    const favoriteChanell = JSON.parse(value) || [];
    this.favoriteChanells = favoriteChanell;
    return this.favoriteChanells;
  };

  updateFavorites = item => {
    const index = this.favoriteChanells.findIndex(channel => channel.radio_id === item.radio_id);

    if (index !== -1) {
      this.favoriteChanells.splice(index, 1);
    } else {
      this.favoriteChanells = [...this.favoriteChanells, item];
    }

    this.saveForites(this.favoriteChanells);
  };

  saveForites = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('favorite-chanell', jsonValue);
    } catch (e) {
      // saving error
      console.log(e.message);
    }
  };
}

export const DataStore = new Data();