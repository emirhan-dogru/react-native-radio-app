import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import {navigate} from '../../helper/Navigation'
import { PlayerStore } from '../../store/Player';

const showAds = (reward_id) => {
  const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : reward_id;
  const randomNumber = Math.random();

  const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
    keywords: ['fashion', 'clothing'],
  });

  const unsubscribe = interstitial.addAdEventListener(
    AdEventType.LOADED,
    () => {
      interstitial.show();
    }
  );

  interstitial.addAdEventListener(
    AdEventType.CLOSED,
    () => {
      PlayerStore.Play();
      if (randomNumber > 0.5) {
        navigate('Buy')
      }
    }
  );

  // Start loading the interstitial straight away
  interstitial.load();

  // Unsubscribe from events on unmount
  return unsubscribe;
};

export default showAds;
