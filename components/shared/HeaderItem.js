import React, { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { ThemeStore } from "../../store/Theme";
import Ionicon from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import SleepModal from "./SleepModal";
import { inject, observer } from "mobx-react";

const HeaderItem = ({SleepStore , PremiumStore}) => {
    const currentMode = ThemeStore.currentMode;
    const { premium } = PremiumStore;
    const navigation = useNavigation();
    const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);
    const style = StyleSheet.create({
        right: {
            flexDirection: 'row',
            alignItems: 'center',
            flex : 1,
            justifyContent :'flex-end'
        },
        logo: {
            marginLeft: 15,
            height: 25,
            width: 120,
        },

        name: {
            fontFamily: 'Lato-Thin',
            color: 'white',
            fontWeight: '900',
            fontSize: 22,
        },
        logout_btn: {
            marginLeft: 10,
        },
        logout_text: {
            color: 'white',
            fontWeight: '500',
            fontSize: 17,
        },
        header_btn: {
            marginLeft: 20,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 2
        },

        inputContainer: {
            marginBottom: 20,
            justifyContent: 'center',
            alignItems: 'flex-end',
        },
        formContainer: {
            width: '100%',
            paddingHorizontal: 30,
            justifyContent: 'center',
            paddingVertical: 30,
        },
        input: {
            backgroundColor: '#161616',
            width: '100%',
            padding: 10,
            borderRadius: 8,
            color: '#ddd',
        },
        btn: {
            paddingHorizontal: 5,
            paddingVertical: 10,
            backgroundColor: '#08d657',
            justifyContent: 'center',
            alignItems: 'center',
            width: 100,
            borderRadius: 5,
        },
        btn_text: {
            color: 'white',
            fontSize: 17,
            fontWeight: '700',
        },
        error: {
            fontSize: 13,
            color: 'orange',
        },
        closeContainer: {
            marginBottom: 20,
            justifyContent: 'center',
            alignItems: 'center',
        },
        close_btn: {
            marginBottom: -150,
            borderWidth: 1,
            borderColor: 'white',
            borderRadius: 100,
            paddingVertical: 5,
            paddingHorizontal: 15,
        },
        closebtn_text: {
            fontSize: 21,
            color: '#fff',
            fontSize: 25,
            fontWeight: '700',
        },
        drawerBar: {
            fontSize: 20,
            color: currentMode === 'light' ? '#fff' : '#fff',
            paddingVertical: 5,
        },
        searchIcon: {
            fontSize: 22,
            color: currentMode === 'light' ? '#fff' : '#fff',
            paddingVertical: 5,
        },
    });

    const openSleepModal = () => {
        setVisiableSleepModal(true)
        navigation.closeDrawer()
      }

    return (
        <>
            <View></View>
            <View style={style.right}>
                <Pressable
                    style={style.header_btn}
                    onPress={() => {
                        premium
                          ? openSleepModal()
                          : navigation.navigate('Buy');
                      }}
                    android_ripple={{ color: '#ccc', borderless: true }}>
                    <MCIcon name={SleepStore.sleepCounter < 1 ? 'timer-off-outline' : 'timer-outline'} style={style.searchIcon} />
                </Pressable>
                <Pressable
                    style={style.header_btn}
                    onPress={() => navigation.navigate('Settings')}
                    android_ripple={{ color: '#ccc', borderless: true }}>
                    <Ionicon name="settings-outline" style={style.searchIcon} />
                </Pressable>
            </View>
            <SleepModal
              isOpen={isVisiableSleepModal}
              closeModal={() => setVisiableSleepModal(false)}
            />
        </>
    )
}

export default inject(
    'SleepStore',
    'PremiumStore'
  )(observer(HeaderItem));