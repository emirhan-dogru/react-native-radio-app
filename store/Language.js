import AsyncStorage from '@react-native-async-storage/async-storage';
import { makeAutoObservable } from 'mobx'

class Language {

  data = null;

  constructor() {
    makeAutoObservable(this);
  }

  saveLanguage = async (language) => {
    try {
      await AsyncStorage.setItem("language", language);
      this.data = language;
    } catch (error) {
      console.log('Error storing value: ', error);
    }
  }

  getLanguage = async () => {
    try {
      const language = await AsyncStorage.getItem("language");
      if (language === null || language === undefined || language === '' || language.length !== 2) {
        this.data = null;
      }
      else {
        this.data = language;
      }
      return this.data;
    } catch (error) {
      console.log('Error retrieving value: ', error);
    }
  }
}

export const LanguageStore = new Language();



