import React, { useEffect, useState } from "react"
import { Appearance, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native"
import { Color, FontFamily, FontSize } from "../GlobalStyles"
import IonIcon from 'react-native-vector-icons/Ionicons'
import { useTranslation } from 'react-i18next';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Adverts from "../middleware/Adverts"
import ConnectionModal from "../components/shared/ConnectionModal"
import { observer, inject } from 'mobx-react';

const App = ({ navigation, ThemeStore, PlayerStore }) => {
    const { currentMode } = ThemeStore;
    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            PlayerStore.hideBar();
            Adverts("ca-app-pub-7806664132415144/2287110119");
        });
        return unsubscribe;
    }, [navigation]);

    const styles = StyleSheet.create({
        content: {
            flex: 1,
            //marginTop: 35,
            // marginHorizontal: 15,
            backgroundColor: currentMode === 'light' ? '#fff' : Color.darkSecondaryColor,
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
            backgroundColor: currentMode === 'light' ? Color.primaryColor : Color.darkPrimaryColor,
        },
        backButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center'
        },

        backIcon: {
            textAlign: 'center',
            fontSize: FontSize.size_13xl,
            color: '#fff',
            fontFamily: FontFamily.circularStd,
        },
        headerTitle: {
            marginLeft: 20,
            fontSize: 22,
            fontFamily: FontFamily.circularStd,
            color: '#fff',
            textTransform: 'uppercase'
        },
        languages: {
            // marginTop: 10,

        },
        languageItem: {
            flexDirection: 'row',
            justifyContent: 'space-between'
        },
        languagesTitle: {
            fontSize: FontSize.textMBold_size,
            fontFamily: FontFamily.textSRegular,
            color: currentMode === 'light' ? '#000' : '#fff',
            paddingLeft: 10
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
        }
    })

    const [theme, setTheme] = useState("");

    useEffect(() => {
        ThemeStore.getCurrentThemeName().then(currentMode => {
            setTheme(currentMode);
        })
    }, [])


    const { t } = useTranslation();

    const handleModePress = (mode) => {
        if (mode === "system") {
            Appearance.setColorScheme(null);
        }
        else {

            Appearance.setColorScheme(mode);
        }
        ThemeStore.saveCurrentThemeName(mode);
        setTheme(mode);
    };

    return <>
         <StatusBar
        backgroundColor={'#222E35'}
        barStyle={'light-content'}
      />
        <View style={styles.header}>
            <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                <IonIcon name={'arrow-back'} style={styles.backIcon} />
            </Pressable>
            <Text style={styles.headerTitle}>{t('mode.title')}</Text>
        </View>
        <View style={styles.content}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.languages}>
                    <Pressable style={styles.languagesBtn} onPress={() => handleModePress("system")} android_ripple={{ color: '#ccc' }}>
                        {theme === "system" ? <MaterialIcons name='radio-button-checked' style={styles.checkIcon} /> : <MaterialIcons name='radio-button-off' style={styles.checkIcon} />}
                        <Text style={styles.languagesTitle}>{t('mode.systemTitle')}</Text>
                    </Pressable>
                    <Pressable style={styles.languagesBtn} onPress={() => handleModePress("light")} android_ripple={{ color: '#ccc' }}>
                        {theme === "light" ? <MaterialIcons name='radio-button-checked' style={styles.checkIcon} /> : <MaterialIcons name='radio-button-off' style={styles.checkIcon} />}
                        <Text style={styles.languagesTitle}>{t('mode.lightTitle')}</Text>
                    </Pressable>
                    <Pressable style={styles.languagesBtn} onPress={() => handleModePress("dark")} android_ripple={{ color: '#ccc' }}>
                        {theme === "dark" ? <MaterialIcons name='radio-button-checked' style={styles.checkIcon} /> : <MaterialIcons name='radio-button-off' style={styles.checkIcon} />}
                        <Text style={styles.languagesTitle}>{t('mode.darkTitle')}</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </View>



        <ConnectionModal />
        {/* <BannerAds unitId={"ca-app-pub-7806664132415144/7194527290"} /> */}
    </>
}

export default inject(
    'ThemeStore',
    'PlayerStore'
)(observer(App));