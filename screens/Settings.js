import React, { useState } from "react";
import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import IonIcon from 'react-native-vector-icons/Ionicons'
import MaterialCommunityIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import AntDesignIcon from 'react-native-vector-icons/AntDesign'
import FontAwesomeNew from 'react-native-vector-icons/FontAwesome6'
import Feather from 'react-native-vector-icons/Feather';
import { Color, FontFamily, FontSize } from "../GlobalStyles";
import LoadingModal from "../components/shared/LoadingModal";
import { OpenPrivacy, OpenTerms } from "../env";
import { useTranslation } from 'react-i18next';
import RatingModal from "../components/shared/RatingModal";
import SendReport from "../components/shared/SendReport";
import VersionNumber from 'react-native-version-number';
import Adverts from "../middleware/Adverts";
import ConnectionModal from "../components/shared/ConnectionModal";
import { PremiumStore } from "../store/Premium";
import { getCountryNameById } from "../helper/Country";
import { DataStore } from "../store/Data";
import { PlayerStore } from "../store/Player";
import SmallBannerAds from "../components/Ads/SmallBannerAds";
import { observer, inject } from 'mobx-react';

const Settings = ({ navigation, ThemeStore }) => {

    const { t, i18n } = useTranslation();

    const premium = PremiumStore.premium;
    const curretMode = ThemeStore.currentMode

    const [country, setCountry] = useState("");
    const [themeName, setThemeName] = useState("");

    React.useEffect(() => {
        Adverts("ca-app-pub-7806664132415144/6964721722");
        PlayerStore.hideBar();
        setCountry(getCountryNameById(DataStore.currentCountryId))
        const unsubscribe = navigation.addListener('focus', () => {
            Adverts("ca-app-pub-7806664132415144/5142600099");

            ThemeStore.getCurrentThemeName().then(currentMode => {
                if (currentMode === 'system') {
                    setThemeName(t('mode.systemTitle'));
                }
                else if (currentMode === 'light') {
                    setThemeName(t('mode.lightTitle'));
                }
                else if (currentMode === 'dark') {
                    setThemeName(t('mode.darkTitle'));
                }
                else {
                    setThemeName("");
                }
            })
        });


        return unsubscribe;
    }, [navigation]);

    const styles = StyleSheet.create({
        content: {
            paddingTop: 15,
            paddingHorizontal: 15,
            paddingBottom: 10,
            backgroundColor: curretMode === 'light' ? '#fff' : Color.darkPrimaryColor,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        backButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },

        backIcon: {
            textAlign: 'center',
            fontSize: FontSize.size_13xl,
            color: curretMode === 'light' ? '#000' : '#fff',
            fontFamily: FontFamily.circularStd,
            padding : 5
        },
        updater_content: {
            backgroundColor: curretMode === 'light' ? '#ebebeb' : Color.darkSecondaryColor,
            borderRadius: 10,
            marginTop: 20,
            marginBottom: 10,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 20,
            alignItems: 'center'
        },
        updater_title_content: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },
        updater_title: {
            fontSize: FontSize.size_5xl,
            fontFamily: FontFamily.circularStd,
            color: curretMode === 'light' ? '#000' : '#fff',
        },
        updater_playstore: {
            marginLeft: 3,
            height: 18,
            width: 18
        },
        updater_subtitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            color: curretMode === 'light' ? '#0004' : 'gray',
            fontWeight: '100'
        },
        updater_icon: {
            height: 18,
            width: 18
        },
        premiumContent: {
            borderRadius: 5,
        },
        premiumBtn: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 15
        },
        premium_btn_icon: {
            color: '#fff',
            fontSize: FontSize.size_5xl
        },
        premium_btn_text: {
            color: '#fff',
            fontSize: FontSize.size_lg,
            marginLeft: 5,
            fontFamily: FontFamily.circularStd,
            textTransform: 'uppercase'
        },
        settings: {
            backgroundColor: curretMode === 'light' ? '#ebebeb' : Color.darkSecondaryColor,
            marginVertical: 10,
            borderRadius: 10,
        },
        settingsTop: {
            paddingHorizontal: 20,
            paddingTop: 20
        },
        settingsTitle: {
            fontSize: FontSize.size_5xl,
            fontFamily: FontFamily.circularStd,
            color: curretMode === 'light' ? '#000' : '#fff',
        },
        settingsBtn: {
            paddingVertical: 20,
            paddingHorizontal: 20,
        },
        settingsBtnContent: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center'
        },
        settingsBtnTwoContent: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        settingsBtnTwoContentRight: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center'
        },
        settingsIconCentent: {
            borderRadius: 5,
            width: 30,
            height: 30,
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        },
        settingsIcon: {
            fontSize: 19,
            color: '#fff',
        },
        settingsContentTitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            marginLeft: 15,
            color: curretMode === 'light' ? '#000' : '#fff',
        },
        settingsContentSubtitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            color: curretMode === 'light' ? '#0004' : 'gray',
        },
        bottomBar: {
            backgroundColor: curretMode === 'light' ? '#ebebeb' : Color.darkSecondaryColor,
            marginVertical: 10,
            borderRadius: 10,
        },
        bottomBtn: {
            paddingVertical: 20,
            paddingHorizontal: 20,
        },
        bottomBtnContent: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center'
        },
        bottomIconContent: {
            backgroundColor: '#587c8c',
            borderRadius: 5,
            width: 30,
            height: 30,
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        },
        bottomIcon: {
            fontSize: 19,
            color: '#fff',
        },
        bottomContentTitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            marginLeft: 15,
            color: curretMode === 'light' ? '#000' : '#fff',
        },
        versionContent: {
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 50
        },
        versionContentTitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            color: curretMode === 'light' ? '#0004' : 'gray',
        }
    })



    const [updateModal, setUpdateModal] = useState(false);
    const [ratingModal, setRatingModal] = useState(false);
    const [ReportModal, setReportModal] = useState(false);


    const openSendReport = () => {
        setRatingModal(false)
        setTimeout(() => {
            setReportModal(true)
        }, 500)
    }
    
    return (<>
     <StatusBar
        backgroundColor={curretMode === 'light' ? Color.white0 : Color.darkPrimaryColor}
        barStyle={curretMode === 'light' ? 'dark-content' : 'light-content'}
      />
        <ScrollView>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                        <IonIcon name={'arrow-back'} style={styles.backIcon} />
                    </Pressable>
                </View>
                <View style={styles.updater}>
                    <Pressable style={styles.updater_content} onPress={() => setUpdateModal(true)} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.updater_left}>
                            <View style={styles.updater_title_content}>
                                <Text style={styles.updater_title}>{t('settings.update_title')}</Text>
                                <Image source={require('../assets/plays.png')} style={styles.updater_playstore} />
                            </View>
                            <Text style={styles.updater_subtitle}>{t('settings.update_subtitle')}</Text>
                        </View>
                        <View style={styles.updater_right}>
                            <Image source={require('../assets/refresh.png')} style={styles.updater_icon} />
                        </View>
                    </Pressable>
                </View>
                <View style={[styles.premiumContent, { backgroundColor: !premium ? Color.primaryColor : Color.disabledColor }]}>
                    <Pressable onPress={() => navigation.navigate('Premium')} android_ripple={{ color: '#ccc' }}
                        style={styles.premiumBtn} disabled={premium ? true : false}
                    >
                        <MaterialCommunityIcon name={'crown'} style={styles.premium_btn_icon} />
                        <Text
                            style={styles.premium_btn_text}
                        >{!premium ? t('settings.premium_btn') : t('settings.premium_active_btn')}</Text>
                    </Pressable>
                </View>
                <View style={styles.settings}>
                    <View style={styles.settingsTop}>
                        <Text style={styles.settingsTitle}>{t('settings.title')}</Text>
                    </View>
                    <Pressable style={styles.settingsBtn} onPress={() => navigation.navigate('Mode')} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.settingsBtnTwoContent}>
                            <View style={styles.settingsBtnTwoContentRight}>
                                <View style={[styles.settingsIconCentent, { backgroundColor: 'gray' }]}>
                                    {
                                        curretMode === 'light' ?
                                            <Feather name={'sun'} style={styles.settingsIcon} />
                                            :
                                            <FontAwesomeNew name='moon' style={styles.settingsIcon} />
                                    }
                                </View>
                                <Text style={styles.settingsContentTitle}>{t('settings.mode_title')}</Text>
                            </View>
                            <View>
                                <Text style={styles.settingsContentSubtitle}>{themeName}</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable style={styles.settingsBtn} onPress={() => navigation.navigate('Country')} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.settingsBtnTwoContent}>
                            <View style={styles.settingsBtnTwoContentRight}>
                                <View style={[styles.settingsIconCentent, { backgroundColor: 'orange' }]}>
                                    <IonIcon name={'location'} style={styles.settingsIcon} />
                                </View>
                                <Text style={styles.settingsContentTitle}>{t('settings.country_title')}</Text>
                            </View>
                            <View>
                                <Text style={styles.settingsContentSubtitle}>{country}</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable style={styles.settingsBtn} onPress={() => navigation.navigate('Language')} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.settingsBtnTwoContent}>
                            <View style={styles.settingsBtnTwoContentRight}>
                                <View style={[styles.settingsIconCentent, { backgroundColor: 'purple' }]}>
                                    <AntDesignIcon name={'earth'} style={styles.settingsIcon} />
                                </View>
                                <Text style={styles.settingsContentTitle}>{t('settings.language_title')}</Text>
                            </View>
                            <View>
                                <Text style={styles.settingsContentSubtitle}>{t('language_name')}</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable style={styles.settingsBtn} onPress={() => OpenPrivacy(i18n.language)} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.settingsBtnContent}>
                            <View style={[styles.settingsIconCentent, { backgroundColor: 'red' }]}>
                                <MaterialCommunityIcon name={'lock'} style={styles.settingsIcon} />
                            </View>
                            <Text style={styles.settingsContentTitle}>{t('settings.privacy_title')}</Text>
                        </View>
                    </Pressable>
                    <Pressable style={styles.settingsBtn} onPress={() => OpenTerms(i18n.language)} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.settingsBtnContent}>
                            <View style={[styles.settingsIconCentent, { backgroundColor: 'green' }]}>
                                <MaterialCommunityIcon name={'cookie'} style={styles.settingsIcon} />
                            </View>
                            <Text style={styles.settingsContentTitle}>{t('settings.terms_title')}</Text>
                        </View>
                    </Pressable>
                </View>

                <View style={styles.bottomBar}>
                    <Pressable style={styles.bottomBtn} onPress={() => setRatingModal(true)} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.bottomBtnContent}>
                            <View style={styles.bottomIconContent}>
                                <MaterialCommunityIcon name={'star'} style={styles.bottomIcon} />
                            </View>
                            <Text style={styles.bottomContentTitle}>{t('settings.rating_title')}</Text>
                        </View>
                    </Pressable>
                    <Pressable style={styles.bottomBtn} onPress={() => navigation.navigate('Message')} android_ripple={{ color: '#ccc' }}>
                        <View style={styles.bottomBtnContent}>
                            <View style={styles.bottomIconContent}>
                                <FontAwesomeNew name={'pen'} style={[styles.bottomIcon, { fontSize: 13 }]} />
                            </View>
                            <Text style={styles.bottomContentTitle}>{t('settings.comeback_message_Title')}</Text>
                        </View>
                    </Pressable>
                </View>
                <View style={styles.versionContent}>
                    <Text style={styles.versionContentTitle}>Version {VersionNumber.appVersion}</Text>
                </View>
            </View>
            <LoadingModal open={updateModal} close={() => setUpdateModal(false)} />
            <RatingModal open={ratingModal} close={openSendReport} />
            <SendReport open={ReportModal} close={() => setReportModal(false)} />

        </ScrollView>
        <ConnectionModal />
        <SmallBannerAds unitId={"ca-app-pub-7806664132415144/2333190651"} />
    </>
    )

}

export default inject(
    'ThemeStore',
)(observer(Settings));