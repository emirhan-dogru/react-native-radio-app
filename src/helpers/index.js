import AsyncStorage from '@react-native-async-storage/async-storage';
import {Linking} from 'react-native';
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

export const getremainingTime = time => {
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  // Saat, dakika ve saniye değerlerini formatlı bir şekilde döndür
  const formattedTime = `${String(hours).padStart(2, '0')}:${String(
    minutes,
  ).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return formattedTime;
};

export const openGooglePlay = googlePlayUrl => {
  if (Platform.OS === 'android') {
    Linking.openURL(`market://details?id=${googlePlayUrl}`);
  }
};

export const openInstagramProfile = instagramUrl => {
  const instagramUsername = instagramUrl; // İlgili Instagram kullanıcı adını burada belirtin

  // Instagram profili açma bağlantısı oluşturun
  const instagramURL = `instagram://user?username=${instagramUsername}`;

  Linking.canOpenURL(instagramURL)
    .then(supported => {
      if (supported) {
        Linking.openURL(instagramURL);
      } else {
        // Instagram uygulaması yoksa, kullanıcının tarayıcıda profili görmesi için bir web bağlantısı oluşturun
        const instagramWebURL = `https://www.instagram.com/${instagramUsername}`;
        Linking.openURL(instagramWebURL);
      }
    })
    .catch(error => {
      console.error('Instagram profili açılırken bir hata oluştu:', error);
    });
};
