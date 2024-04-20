import tr from '../locales/tr';
import en from '../locales/en';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { LanguageStore } from "../store/Language";
import { NativeModules } from "react-native";
import { locales } from '../locales/locales';

export const getcurrentLanguage = async () => {
    try {
        LanguageStore.getLanguage().then(language => {
            if (language !== null) {
                saveLanguage(language)
            }
            else {
                getCountryCode().then((savedLanguage) => {
                    saveLanguage(savedLanguage)

                }).catch(error => {
                    console.error('Hata:', error);
                });
            }
        });

    } catch (error) {
        console.error('Dil ayarı yapılırken bir hata oluştu:', error);
    }
};

const getCountryCode = async () => {
    const locale = NativeModules.I18nManager.localeIdentifier.split('_')[0];
    if (locales.hasOwnProperty(locale)) {
        //return => örn: 'tr' şeklinde döner
        return locale;
        
    } else {
        return 'en';
    }
}

export const saveLanguage = (language) => {
    LanguageStore.saveLanguage(language).then(() => {
        i18n.use(initReactI18next).init({
            compatibilityJSON: 'v3',
            resources: {
                tr : { translation: tr },
                en : { translation: en },
            },
            lng: language, // Varsayılan dil
            fallbackLng: en, // Yedek dil
            interpolation: {
                escapeValue: false,
            },
        });
    }).catch(error => {
        console.error('Dil alınırken bir hata oluştu:', error);
    });
}