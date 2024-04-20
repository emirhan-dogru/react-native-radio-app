import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import OIcon from 'react-native-vector-icons/Octicons';
import HeaderItem from './HeaderItem';
import { ThemeStore } from '../../store/Theme';
import { Color, FontFamily } from '../../GlobalStyles';
import { useTranslation } from 'react-i18next';


const Header = () => {
  const { t } = useTranslation();

  const currentMode = ThemeStore.currentMode;
  const navigation = useNavigation();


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
      flex : 2,
      flexDirection: 'row',
      alignItems: 'center',
    },

    drawerBar: {
      fontSize: 20,
      color: currentMode === 'light' ? '#fff' : '#fff',
      paddingVertical: 5,
    },

    contentItem: {
      padding: 3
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

  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
          <Pressable
            onPress={() => navigation.openDrawer()}
            style={style.contentItem}
            android_ripple={{ color: '#ccc', borderless: true }}>
            <OIcon name="three-bars" style={style.drawerBar} />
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
