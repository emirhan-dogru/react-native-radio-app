import AsyncStorage from '@react-native-async-storage/async-storage';
import * as RNLocalize from 'react-native-localize';

export const convertFirstLetterToUpperCase = text => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const currentLanguage = async () => {
  let lng = 'en';
  try {
    const language = await AsyncStorage.getItem('language');
    if (language) {
      lng = language;
    } else {
      // AsyncStorage'de dil yoksa telefonun dilini al
      const preferredLocale = RNLocalize.getLocales()[0];
      if (preferredLocale.languageCode === 'tr') {
        lng = 'tr';
      } else {
        lng = 'en';
      }
    }
    return lng;
  } catch (error) {
    console.error('Dil ayarı yapılırken bir hata oluştu:', error);
  }
};
