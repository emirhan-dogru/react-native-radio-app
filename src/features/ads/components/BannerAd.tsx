import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  BannerAd as GADBannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';
import {usePremiumStore} from '@features/premium/store/premiumStore';

const BANNER_AD_UNIT_ID = __DEV__
  ? TestIds.BANNER
  : 'ca-app-pub-7806664132415144/4971051575';

interface BannerAdProps {
  size?: BannerAdSize;
}

export function BannerAdComponent({
  size = BannerAdSize.ANCHORED_ADAPTIVE_BANNER,
}: BannerAdProps) {
  const isPremium = usePremiumStore(s => s.isPremium);

  if (isPremium) {
    return null;
  }

  return (
    <View style={styles.container}>
      <GADBannerAd
        unitId={BANNER_AD_UNIT_ID}
        size={size}
        requestOptions={{requestNonPersonalizedAdsOnly: true}}
        onAdFailedToLoad={error => {
          if (__DEV__) console.log('Banner ad failed:', error);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
});
