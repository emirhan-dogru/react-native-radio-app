import az from '../locales/az';
import cs from '../locales/cs';
import de from '../locales/de';
import en from '../locales/en';
import es from '../locales/es';
import fr from '../locales/fr';
import hr from '../locales/hr';
import itn from '../locales/in';
import it from '../locales/it';
import ja from '../locales/ja';
import ko from '../locales/ko';
import nl from '../locales/nl';
import pl from '../locales/pl';
import pt from '../locales/pt';
import ru from '../locales/ru';
import tr from '../locales/tr';
import zh from '../locales/zh';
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
                az : { translation: az },
                cs : { translation: cs },
                de : { translation: de },
                en : { translation: en },
                es : { translation: es },
                fr : { translation: fr },
                hr : { translation: hr },
                in : { translation: itn },
                it : { translation: it },
                ja : { translation: ja },
                ko : { translation: ko },
                nl : { translation: nl },
                pl : { translation: pl },
                pt : { translation: pt },
                ru : { translation: ru },
                tr : { translation: tr },
                zh : { translation: zh },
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