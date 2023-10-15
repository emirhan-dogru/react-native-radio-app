import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const showAds = async reward_id => {
  const adUnitId = reward_id;
  console.log(reward_id);

  const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
    keywords: ['fashion', 'clothing'],
  });

  const unsubscribe = interstitial.addAdEventListener(
    AdEventType.LOADED,
    () => {
      interstitial.show();
    },
  );

  // Start loading the interstitial straight away
  interstitial.load();

  // Unsubscribe from events on unmount
  return unsubscribe;
};

export default showAds;
