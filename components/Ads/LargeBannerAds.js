import React, { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native"
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { PremiumStore } from "../../store/Premium";
import { inject, observer } from "mobx-react";
import { useTranslation } from "react-i18next";

const LargeBannerAds = ({ unitId , ThemeStore }) => {

    const [loaded, setLoaded] = useState(false);

    const { currentMode } = ThemeStore;

    const { t } = useTranslation();

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'column',
            backgroundColor: currentMode === 'light' ? '#0001' : '#fff1',
            paddingVertical: 5,
            opacity : loaded ? 1 :0,
            display : loaded ? 'flex' : 'none'
        },
        header: {
            flex: 1,
            backgroundColor: currentMode === 'light' ? '#fff' : '#000',
            paddingVertical: 10,
            paddingHorizontal: 10,

        },
        adsTitle: {
            fontSize: 13,
            color : currentMode !== 'light' && '#ccc'
        },
        content: {
            flex: 11,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#fff'
        }
    });

    const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : unitId;



    return (
        <>
            {PremiumStore.premium === false ?
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.adsTitle}>{ t('ads.title') }</Text>
                    </View>
                    <View style={styles.content}>
                        <BannerAd
                            size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
                            unitId={adUnitId}
                            onAdLoaded={() => setLoaded(true)}
                        />
                    </View>
                </View>
                : <></>}
        </>
    );

}

export default inject(
    'ThemeStore',
  )(observer(LargeBannerAds));