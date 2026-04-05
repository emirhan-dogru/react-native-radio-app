import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {NativeModules, Platform} from 'react-native';
import {storage} from '@shared/services/storageService';

import en from './resources/en.json';
import tr from './resources/tr.json';
import az from './resources/az.json';
import cs from './resources/cs.json';
import de from './resources/de.json';
import es from './resources/es.json';
import fr from './resources/fr.json';
import hr from './resources/hr.json';
import ind from './resources/in.json';
import it from './resources/it.json';
import ja from './resources/ja.json';
import ko from './resources/ko.json';
import nl from './resources/nl.json';
import pl from './resources/pl.json';
import pt from './resources/pt.json';
import ru from './resources/ru.json';
import zh from './resources/zh.json';

const LANGUAGE_KEY = 'app_language';

const resources: Record<string, {translation: typeof en}> = {
  en: {translation: en},
  tr: {translation: tr},
  az: {translation: az},
  cs: {translation: cs},
  de: {translation: de},
  es: {translation: es},
  fr: {translation: fr},
  hr: {translation: hr},
  in: {translation: ind},
  it: {translation: it},
  ja: {translation: ja},
  ko: {translation: ko},
  nl: {translation: nl},
  pl: {translation: pl},
  pt: {translation: pt},
  ru: {translation: ru},
  zh: {translation: zh},
};

const SUPPORTED_LANGUAGES = Object.keys(resources);

function getDeviceLanguage(): string {
  let locale = 'en';
  try {
    if (Platform.OS === 'ios') {
      locale =
        NativeModules.SettingsManager?.settings?.AppleLocale ??
        NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ??
        'en';
    } else {
      locale = NativeModules.I18nManager?.localeIdentifier ?? 'en';
    }
  } catch {
    locale = 'en';
  }
  const code = locale.split(/[_-]/)[0] ?? 'en';
  return SUPPORTED_LANGUAGES.includes(code) ? code : 'en';
}

export function getStoredLanguage(): string {
  return storage.getString(LANGUAGE_KEY) ?? getDeviceLanguage();
}

export function setLanguage(lang: string): void {
  storage.set(LANGUAGE_KEY, lang);
  i18n.changeLanguage(lang);
}

export function getSupportedLanguages(): Array<{code: string; name: string}> {
  return [
    {code: 'az', name: 'Azərbaycanca'},
    {code: 'cs', name: 'Čeština'},
    {code: 'de', name: 'Deutsch'},
    {code: 'en', name: 'English'},
    {code: 'es', name: 'Español'},
    {code: 'fr', name: 'Français'},
    {code: 'hr', name: 'Hrvatski'},
    {code: 'in', name: 'Bahasa Indonesia'},
    {code: 'it', name: 'Italiano'},
    {code: 'ja', name: '日本語'},
    {code: 'ko', name: '한국어'},
    {code: 'nl', name: 'Nederlands'},
    {code: 'pl', name: 'Polski'},
    {code: 'pt', name: 'Português'},
    {code: 'ru', name: 'Русский'},
    {code: 'tr', name: 'Türkçe'},
    {code: 'zh', name: '中文'},
  ];
}

i18n.use(initReactI18next).init({
  resources,
  lng: getStoredLanguage(),
  fallbackLng: 'en',
  interpolation: {escapeValue: false},
  react: {useSuspense: false},
});

export default i18n;
