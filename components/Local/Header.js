import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  Pressable,
  Image,
} from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import HeaderItem from '../shared/HeaderItem';
import { ThemeStore } from '../../store/Theme';
import { Color, FontFamily } from '../../GlobalStyles';
import { useTranslation } from 'react-i18next';


const Header = (props) => {
    const currentMode = ThemeStore.currentMode



  const style = StyleSheet.create({
    header: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 15,
      paddingHorizontal: 15,
      paddingBottom: 15,

      backgroundColor: currentMode === 'light' ? Color.primaryColor : '#222E35',
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    contentItem: {
      padding: 3
    },
    name: {
      fontFamily: 'Lato-Thin',
      color: 'white',
      fontWeight: '900',
      fontSize: 22,
    },
   
    drawerBar: {
      fontSize: 20,
      color: currentMode === 'light' ? '#fff' : '#fff',
      paddingVertical: 5,
    },
    
    titleContent: {
      marginLeft: 20
    },
    title: {
      color: Color.white0,
      fontFamily : FontFamily.circularStd,
      fontSize : 20,
    }
  });

  const backLocal = () => {
    props.refreshChanells(true);
  };
  const { t } = useTranslation();

  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
              <Pressable
                onPress={() => backLocal()}
                style={style.contentItem}
                android_ripple={{ color: '#ccc', borderless: true }}>
                <Ionicon name={'arrow-back'} style={style.drawerBar} />
              </Pressable>

              <View style={style.titleContent}>
            <Text style={style.title}>{ t('app_title') }</Text>
          </View>
        </View>
       <HeaderItem />
      </View>
    </>
  );
};

export default Header;
