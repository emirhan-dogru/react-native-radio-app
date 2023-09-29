import * as RNLocalize from 'react-native-localize';
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from '../language/en';
import tr from '../language/tr';
import {observable, action, makeAutoObservable} from 'mobx';

class LanguageStore {
  currentLanguage = null;

  constructor() {
    makeAutoObservable(this, {
      player: observable,
      savePlayer: action,
      getPlayer: action,
    });
  }

  async Bootstraper() {
    const language = await AsyncStorage.getItem('language');
    if (language) {
      this.currentLanguage = language;
    } else {
      // AsyncStorage'de dil yoksa telefonun dilini al
      const preferredLocale = RNLocalize.getLocales()[0];
      if (preferredLocale.languageCode === 'tr') {
        this.currentLanguage = 'tr';
      } else {
        this.currentLanguage = 'en';
      }
    }

    // Dil ayarı güncellendikten sonra i18n yapılandırması yapılır
    i18n.use(initReactI18next).init({
      resources: {
        en: {translation: en},
        tr: {translation: tr},
      },
      lng: this.currentLanguage, // Varsayılan dil
      fallbackLng: this.currentLanguage === 'tr' ? 'en' : 'tr', // Yedek dil
      interpolation: {
        escapeValue: false,
      },
    });
  }
}

const language = new LanguageStore();
language.Bootstraper();

export default language;
