import { Appearance, Linking } from "react-native";
import { ThemeStore } from "./store/Theme";
import axios from "axios";

/*
 The API key for your app from the RevenueCat dashboard: https://app.revenuecat.com
 */
// console.error(
//   "Modify this property to reflect your app's API key, then comment this line out.",
// );


//storage country id cleanup version number
export const CLEANUP_VERSION = "1"

ThemeStore.getCurrentThemeName();
ThemeStore.currentMode = Appearance.getColorScheme();

Appearance.addChangeListener((theme) => {
  ThemeStore.changeTheme(theme.colorScheme);
});

export const FIREBASE_KEY = __DEV__ ? 'https://radiofm-test-default-rtdb.firebaseio.com' : 'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app';

/*
  The entitlement ID from the RevenueCat dashboard that is activated upon successful in-app purchase for the duration of the purchase.
  */
// console.error(
//   "Modify this property to reflect your app's entitlement identifier, then comment this line out.",
// );
export const ENTITLEMENT_ID = 'pro';

export const API_KEY = 'goog_bMVgfOyFsdIgEWosZWRaoyoUUdT'

export const OpenPrivacy = (language) => {
  axios.get(FIREBASE_KEY + "/app/config/social.json").then((response) => {
    Linking.openURL(`${response.data.privacy}/${language}/`);
  })
};

export const OpenTerms = (language) => {
  axios.get(FIREBASE_KEY + "/app/config/social.json").then((response) => {
    Linking.openURL(`${response.data.terms}/${language}/`);
  })
};

export const SendMail = (title, description) => {
  axios.get(FIREBASE_KEY + "/app/config/social.json").then((response) => {
    Linking.openURL(`mailto:${response.data.mail}?subject=${title}&body=${description}`)
  })

}

export const playStoreUrl = () => {
  axios.get(FIREBASE_KEY + "/app/version.json").then((response) => {
    Linking.openURL(`market://details?id=${response.data.googlePlayUrl}`);
  })
}

export const playStoreFullUrl = () => {
  axios.get(FIREBASE_KEY + "/app/version.json").then((response) => {
    return `https://play.google.com/store/apps/details?id=${response.data.googlePlayUrl}`;
  })

}

export const InstagramProfile = async () => {
  const response = await axios.get(FIREBASE_KEY + "/app/config/social.json")
  const instagramUsername = response.data.instagram;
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