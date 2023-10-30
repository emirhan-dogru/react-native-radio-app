import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import en from '../language/en';
import tr from '../language/tr';
import {observable, action, makeAutoObservable, autorun} from 'mobx';
import {currentLanguage} from '../helpers';

class LanguageStore {
  currentLanguage = null;

  constructor() {
    makeAutoObservable(
      this,
      {
        currentLanguage: observable,
        savePlayer: action,
        getPlayer: action,
        selectedLanguage: action,
      },
      autorun(() => {
        this.Bootstraper();
      }),
    );
  }

  Bootstraper() {
    currentLanguage()
      .then(language => {
        this.currentLanguage = language;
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
      })
      .catch(error => {
        console.error('Dil alınırken bir hata oluştu:', error);
      });
  }
}

export default new LanguageStore();
