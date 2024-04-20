import React, { useEffect, useMemo, useState } from "react"
import { ActivityIndicator, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import { Color, FontFamily, FontSize } from "../GlobalStyles"
import IonIcon from 'react-native-vector-icons/Ionicons'
import { country } from "../helper/Country"
import { useTranslation } from 'react-i18next';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Adverts from "../middleware/Adverts"
import ConnectionModal from "../components/shared/ConnectionModal"
import { DataStore } from "../store/Data"
import axios from "axios"
import { FIREBASE_KEY } from "../env"
import {observer, inject} from 'mobx-react';
import { PlayerStore } from "../store/Player"

const App = ({ navigation , ThemeStore }) => {

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            PlayerStore.hideBar();
            Adverts("ca-app-pub-7806664132415144/8307591546");
        });
        return unsubscribe;
    }, [navigation]);

    const {currentMode} = ThemeStore;

    const styles = StyleSheet.create({
        content: {
            //marginTop: 35,
            // marginHorizontal: 15,
            backgroundColor : currentMode === 'light' ? '#fff' : Color.darkSecondaryColor,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            // marginHorizontal: 15,
            paddingHorizontal: 15,
            paddingTop: 15,
            //marginBottom : 15,
            paddingBottom: 10,
            borderBottomColor: '#000',
            borderBottomWidth: 0.3,
            backgroundColor: currentMode === 'light' ? '#fff' : Color.darkPrimaryColor,
        },
        backButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center'
        },

        backIcon: {
            textAlign: 'center',
            fontSize: FontSize.size_13xl,
            color: currentMode === 'light' ? '#000' : '#fff',
            fontFamily: FontFamily.circularStd,
        },
        headerTitle: {
            marginLeft: 10,
            fontSize: 22,
            fontFamily: FontFamily.circularStd,
            color: currentMode === 'light' ? '#000' : '#fff',
            textTransform: 'uppercase'
        },
        languages: {
            marginTop: 10,

        },
        languageItem: {
            flexDirection: 'row',
            justifyContent: 'space-between'
        },
        languagesTitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            color: currentMode === 'light' ? '#000' : '#fff',
            paddingLeft : 10
        },
        languagesBtn: {
            paddingHorizontal: 15,
            paddingVertical: 15,
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center'

        },
        languagesSeperator: {
            borderColor: 'gray',
            borderWidth: 0.3,
            marginHorizontal: 15,
        },
        checkIcon: {
            fontSize: 20,
            color: Color.googleİndicatorColor
        },
        loadingContent: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor : currentMode === 'light' ? '#fff' : Color.darkSecondaryColor,
        }
    })

    const [CountryCodes, setCountryCodes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setCountryCodes(Object.keys(country))
            setLoading(false)
        }, 600);
    }, [])



    const { t } = useTranslation();
    

    const handleCountryPress = async(CountryId) => {
        DataStore.saveCountryId(CountryId)
        DataStore.refreshhomepageChanells = true;
        const response = await axios.get(`${FIREBASE_KEY}/category/${CountryId}/stations.json`);
        const data = Object.values(response.data);
        DataStore.homepageChanells = data;
        navigation.navigate('Home');
    };

    return <>
    <StatusBar
        backgroundColor={currentMode === 'light' ? Color.white0 : Color.darkPrimaryColor}
        barStyle={currentMode === 'light' ? 'dark-content' : 'light-content'}
      />
        <View style={styles.header}>
            <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                <IonIcon name={'arrow-back'} style={styles.backIcon} />
            </Pressable>
            <Text style={styles.headerTitle}>{ t('country.title') }</Text>
        </View>
        <>
            {loading ? (
                <View style={styles.loadingContent}>
                    <ActivityIndicator size={50} color={Color.googleİndicatorColor} />
                </View>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.content}>
                        <View style={styles.languages}>
                            {CountryCodes.map(CountryCode => (
                                <View key={country[CountryCode].country_id} >
                                    <Pressable key={country[CountryCode].country_id} style={styles.languagesBtn} onPress={() => handleCountryPress(country[CountryCode].country_id)} android_ripple={{ color: '#ccc' }}>
                                    {DataStore.currentCountryId === country[CountryCode].country_id ? <MaterialIcons name='radio-button-checked' style={styles.checkIcon} /> : <MaterialIcons name='radio-button-off' style={styles.checkIcon} />}
                                        <Text key={country[CountryCode].country_id} style={styles.languagesTitle}>{country[CountryCode].country_name}</Text>                                     
                                    </Pressable>
                                </View>
                            ))}
                        </View>
                    </View>
                </ScrollView>
            )}
        </>


        <ConnectionModal />
        {/* <BannerAds unitId={"ca-app-pub-7806664132415144/7194527290"} /> */}
    </>
}

export default inject(
    'ThemeStore',
  )(observer(App));