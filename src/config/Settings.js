import * as RNLocalize from 'react-native-localize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from '../language/en';
import tr from '../language/tr';

let currentLanguage = '';

const setCurrentLanguage = data => {
  currentLanguage = data;
};

// AsyncStorage'de kaydedilmiş dil varsa onu al
AsyncStorage.getItem('language').then(language => {
  if (language) {
    setCurrentLanguage(language);
  } else {
    // AsyncStorage'de dil yoksa telefonun dilini al
    const preferredLocale = RNLocalize.getLocales()[0];
    if (preferredLocale.languageCode === 'tr') {
      setCurrentLanguage('tr');
    } else {
      setCurrentLanguage('en');
    }
  }
});

export const language = key => {
  // currentLanguage değişkenine göre ilgili dil dosyasını seçin
  const languageData = currentLanguage === 'tr' ? tr : en;

  // İstenen anahtar (key) ile dil dosyasından veriyi alın
  if (languageData.hasOwnProperty(key)) {
    return languageData[key];
  } else {
    // Eğer anahtar bulunamazsa, varsayılan bir değer veya anahtarı geri dönebilirsiniz.
    return key; // veya return 'Bu çeviri bulunamadı';
  }
};
