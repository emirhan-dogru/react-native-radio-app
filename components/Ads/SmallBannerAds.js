import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { BannerAd, BannerAdSize, TestIds, useInterstitialAd } from 'react-native-google-mobile-ads';
import { PremiumStore } from "../../store/Premium";
import { Color } from "../../GlobalStyles";

const SmallBannerAds = ({ unitId }) => {
    const [loaded, setLoaded] = useState(false);

    const styles = StyleSheet.create({
        container : {
            opacity : loaded ? 1 :0,
            display : loaded ? 'flex' : 'none'
        },
        loader: {
            opacity: !loaded ? 1 : 0,
            display: !loaded ? 'flex' : 'none'
        },
        ads: {
            opacity: loaded ? 1 : 0,
            display: loaded ? 'flex' : 'none'
        }
    })



    const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : unitId;

    return (
        <>
            {PremiumStore.premium === false ?
                <View style={styles.container}>
                    <View style={styles.content}>
                        <BannerAd
                            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                            unitId={adUnitId}
                            onAdLoaded={() => setLoaded(true)}
                        />
                    </View>
                </View>
                : <></>}
        </>
    );

}

export default SmallBannerAds;