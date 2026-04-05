import {useCallback, useEffect, useRef} from 'react';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import {usePremiumStore} from '@features/premium/store/premiumStore';

const INTERSTITIAL_AD_UNIT_ID = __DEV__
  ? TestIds.INTERSTITIAL
  : 'ca-app-pub-7806664132415144/8425143051';

const COOLDOWN_MS = 3 * 60 * 1000; // 3 minutes between interstitials

export function useInterstitialAd() {
  const isPremium = usePremiumStore(s => s.isPremium);
  const interstitialRef = useRef<InterstitialAd | null>(null);
  const lastShownRef = useRef<number>(0);
  const isLoadedRef = useRef<boolean>(false);

  useEffect(() => {
    if (isPremium) return;

    const interstitial = InterstitialAd.createForAdRequest(
      INTERSTITIAL_AD_UNIT_ID,
      {requestNonPersonalizedAdsOnly: true},
    );

    const loadedUnsub = interstitial.addAdEventListener(
      AdEventType.LOADED,
      () => {
        isLoadedRef.current = true;
      },
    );

    const closedUnsub = interstitial.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        isLoadedRef.current = false;
        interstitial.load();
      },
    );

    const errorUnsub = interstitial.addAdEventListener(
      AdEventType.ERROR,
      () => {
        isLoadedRef.current = false;
      },
    );

    interstitialRef.current = interstitial;
    interstitial.load();

    return () => {
      loadedUnsub();
      closedUnsub();
      errorUnsub();
    };
  }, [isPremium]);

  const showInterstitial = useCallback((): boolean => {
    if (isPremium) return false;

    const now = Date.now();
    if (now - lastShownRef.current < COOLDOWN_MS) return false;
    if (!isLoadedRef.current || !interstitialRef.current) return false;

    interstitialRef.current.show();
    lastShownRef.current = now;
    return true;
  }, [isPremium]);

  return {showInterstitial};
}
