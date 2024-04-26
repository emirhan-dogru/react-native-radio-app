import React, { useEffect, useState } from "react"
import { Alert, FlatList, Image, Pressable, StatusBar, StyleSheet, Text, ToastAndroid, View } from "react-native"
import { Color, FontFamily, FontSize } from "../GlobalStyles"
import IonIcon from 'react-native-vector-icons/Ionicons'
import { useTranslation } from 'react-i18next';
import AntDesign from 'react-native-vector-icons/AntDesign'
import ConnectionModal from "../components/shared/ConnectionModal";
import Purchases from 'react-native-purchases';
import { PremiumStore } from '../store/Premium';
import {observer, inject} from 'mobx-react';
import { API_KEY , ENTITLEMENT_ID } from '../env';
import { PlayerStore } from "../store/Player";


const Buy = ({ navigation , ThemeStore }) => {

    const [buttonDisabled, setButtonDisabled] = useState(true)
    const [packages, setPackages] = useState([]);
    const premium = PremiumStore.premium;
    const [isPurchasing, setIsPurchasing] = useState(false);
    const {currentMode} = ThemeStore


    const styles = StyleSheet.create({
        content: {
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingHorizontal: 15,
            backgroundColor : currentMode === 'light' ? Color.white0 : Color.darkPrimaryColor,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginTop: 35,
        },
        headerContent: {
            flex: 4,
            justifyContent: 'flex-start',
            alignItems: 'center',
        },
        closeButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center'
        },
        logo: {
            height: 90,
            width: 90,
            marginBottom: 15
        },
        headerTextContent: {
            marginTop: 10
        },
        unlockyText: {
            fontFamily: FontFamily.textSRegular,
            fontSize: FontSize.size_5xl,
            color: currentMode === 'light' ? '#000' : '#fff',
        },
        appName: {
            fontFamily: FontFamily.circularStd,
        },
        line: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: 80,
            height: 80,
            resizeMode: 'contain'
        },
        closeIcon: {
            textAlign: 'center',
            fontSize: FontSize.size_13xl,
            color: currentMode === 'light' ? '#0004' : '#fff4',
            fontFamily: FontFamily.circularStd,
        },
        buyContent: {
            flex: 9,
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',

        },
        adsContent: {
            flexDirection: 'row',
            alignItems: 'center',
            // marginBottom : 10,
            padding: 5
        },
        adsFirst: {
            backgroundColor: Color.disabledColor,
            borderRadius: 20
        },
        checkIcon: {
            color: Color.primaryColor,
            fontSize: FontSize.size_lg,
        },
        adsText: {
            fontFamily: FontFamily.circularStd,
            color: currentMode === 'light' ? '#000' : '#fff',
            textAlign: 'left',
            fontSize: 20,
            marginLeft: 10
        },
        footer: {
            flex: 4,
        },
        footerText: {
            marginHorizontal: 30,
            fontFamily: FontFamily.circularStd,
            color: currentMode === 'light' ? '#0007' : '#fff7',
            fontSize: FontSize.size_lg,
        },
        btnContent: {
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 50,
            height: 50,
            marginVertical: 20,
            backgroundColor: Color.primaryColor,
        },

        btnText: {
            color: '#fff',
            fontSize: 22,
            fontFamily: FontFamily.circularStd,
            textAlign: 'center',
        },

        textArea: {
            width: '100%',
            height: '100%',
            padding: 10,
            textAlignVertical: 'top',
            fontFamily: FontFamily.textSRegular,
            color: currentMode === 'light' ? '#000' : '#fff',
            fontSize: 15,
            backgroundColor: '#0001',
        },

        container: {
            flex: 1,
            justifyContent: 'center'
        },
    })


    const { t, i18n } = useTranslation();



    useEffect(() => {
        PlayerStore.hideBar();
        if (premium) {
            navigation.navigate('Home');
        }

        // Get current available packagesc
        Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);
        Purchases.configure({
            apiKey: API_KEY,
            appUserID: null,
            observerMode: false,
            useAmazon: false,
        });

        const getPackages = async () => {
            try {
                const offerings = await Purchases.getOfferings();
                if (
                    offerings.current !== null &&
                    offerings.current.availablePackages.length !== 0
                ) {
                    setPackages(offerings.current.availablePackages);
                }
            } catch (e) {
                Alert.alert('Error getting offers', e.message);
                navigation.goBack();
            }
        };

        getPackages();
    }, []);

    const PaymentItem = ({ purchasePackage, setIsPurchasing }) => {
        const {
            product: { title, description, priceString, price },
            packageType,
        } = purchasePackage;

        const onSelection = async () => {
            // setIsPurchasing(true);

            try {
                const purchaseMade = await Purchases.purchasePackage(purchasePackage);

                if (
                    typeof purchaseMade.customerInfo.entitlements.active[ENTITLEMENT_ID] !==
                    'undefined'
                ) {
                    PremiumStore.setPremium(true);
                    ToastAndroid.showWithGravity(t('pay.paySuccess'), ToastAndroid.LONG, ToastAndroid.BOTTOM);
                    navigation.navigate('HomeStack');
                }
            } catch (e) {
                if (!e.userCancelled) {
                    Alert.alert('Error purchasing package', e.message);
                }
                // } finally {
                //   setIsPurchasing(false);
            }
        };

        return (<>
        { packageType === 'ANNUAL' &&
        <>
            <Text style={styles.footerText}>{t('pay.buyScreen.description' , { priceString })}</Text>
            <Text style={styles.footerText}>{t('pay.buyScreen.subdescription')}</Text>
            <Pressable onPress={onSelection} style={styles.btnContent} android_ripple={{ color: '#ccc' }}>
                <Text style={styles.btnText}>{t('pay.buyScreen.button')}</Text>
            </Pressable>
            </>
            }
        </>
        )
    }

    return (
        <View style={styles.content}>
            <StatusBar
            backgroundColor={currentMode === 'light' ? Color.white0 : Color.darkPrimaryColor}
            barStyle={currentMode === 'light' ? 'dark-content' : 'light-content'}
        />
            <View style={styles.header}>
                <Pressable style={styles.closeButton} onPress={() => navigation.goBack()}>
                    <IonIcon name={'close'} style={styles.closeIcon} />
                </Pressable>
            </View>
            <View style={styles.headerContent}>
                <Image source={require('../assets/buyicon.png')} style={styles.logo} />
                <View >
                    <Text style={styles.unlockyText}>{t('pay.buyScreen.TitlefirstText')} <Text style={styles.appName}>{t('pay.buyScreen.TitlesecondText')}</Text></Text>
                    <Image source={require('../assets/blue_line.png')} style={styles.line} />
                </View>
            </View>
            <View style={styles.buyContent}>
                <View>
                    <View style={[styles.adsContent, styles.adsFirst]}>
                        <AntDesign name={'checkcircle'} style={styles.checkIcon} />
                        <Text style={styles.adsText}>{t('pay.propertyTitle1')}</Text>
                    </View>
                    <View style={styles.adsContent}>
                        <AntDesign name={'checkcircle'} style={styles.checkIcon} />
                        <Text style={styles.adsText}>{t('pay.propertyTitle3')}</Text>
                    </View>
                    <View style={styles.adsContent}>
                        <AntDesign name={'checkcircle'} style={styles.checkIcon} />
                        <Text style={styles.adsText}>{t('pay.propertyTitle2')}</Text>
                    </View>
                    <View style={styles.adsContent}>
                        <AntDesign name={'checkcircle'} style={styles.checkIcon} />
                        <Text style={styles.adsText}>{t('pay.propertyTitle4')}</Text>
                    </View>
                    <View style={styles.adsContent}>
                        <AntDesign name={'checkcircle'} style={styles.checkIcon} />
                        <Text style={styles.adsText}>{t('pay.propertyTitle5')}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.footer}>
                <FlatList
                    scrollEnabled={false}
                    data={packages}
                    renderItem={({ item }) => (
                        <PaymentItem
                            purchasePackage={item}
                            setIsPurchasing={setIsPurchasing}
                        />
                    )}
                    keyExtractor={item => item.identifier}
                    numColumns={1}
                />
            </View>
            <ConnectionModal />
        </View>


    )
}

export default inject(
    'ThemeStore',
  )(observer(Buy));