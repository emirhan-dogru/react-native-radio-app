import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  Image,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/Octicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import {observer, inject} from 'mobx-react';
import {useNavigation} from '@react-navigation/native';
import {BannerAd, BannerAdSize} from 'react-native-google-mobile-ads';

const FullScreenControls = ({ThemeStore, DataStore, LanguageStore}) => {
  const theme = ThemeStore.currentMode;
  const premium = false; // DataStore.premium;

  const navigation = useNavigation();

  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      backgroundColor: theme === 'light' ? '#d36c28' : '#222E35',
    },
    content: {
      backgroundColor: theme === 'light' ? '#d36c28' : '#222E35',
      height: '100%',
    },
    search_icon: {
      position: 'absolute',
      padding: 4,
      top: 20,
      left: 10,
    },
    right_content: {},
    title: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      //  paddingLeft: 15,
      fontFamily: 'Roboto-Regular',
      fontSize: 21,
      color: theme === 'light' ? '#fff' : '#d1d7db',
    },
    image_content: {
      marginTop: 30,
      marginHorizontal: 30,
    },
    banner_image: {
      height: 300,
      width: '100%',
      borderRadius: 10,
    },
    description_title: {
      marginTop: 20,
      marginBottom: 10,
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      fontFamily: 'Roboto-Bold',
      fontSize: 19,
      color: theme === 'light' ? '#fff' : '#d1d7db',
    },
    description_d: {
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      fontFamily: 'Roboto-Regular',
      letterSpacing: 1.3,
      fontSize: 17,
      color: theme === 'light' ? '#fff' : '#d1d7db',
    },
    bottom_btn: {
      marginTop: 50,
      marginHorizontal: 30,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    btnItem: {},
    icon: {
      padding: 10,
      borderRadius: 100,
    },
  });

  return (
    <>
      <View style={style.header}>
        <Text style={style.title}>KRAL POP</Text>

        <Pressable
          style={style.search_icon}
          onPress={() => navigation.goBack()}
          android_ripple={{color: '#ccc', borderless: true}}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#fff' : '#d1d7db'}
            size={30}
          />
        </Pressable>
      </View>
      <View style={style.content}>
        {!premium && (
          <BannerAd
            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
            unitId="ca-app-pub-7806664132415144/7967121981"
            onAdLoaded={() => {
              console.log('Advert loaded');
            }}
            onAdFailedToLoad={error => {
              console.error('Advert failed to load: ', error);
            }}
          />
        )}
        <View style={style.image_content}>
          <Image
            source={{
              uri: 'https://i.ytimg.com/vi/Qp4-TInU8aU/maxresdefault.jpg',
            }}
            style={style.banner_image}
          />
        </View>

        <View style={style.description_content}>
          <Text style={style.description_title}>Web ⋅ KRAL POP</Text>
          <Text style={style.description_d}>POP, Turkey</Text>
        </View>

        <View style={style.bottom_btn}>
          <View style={style.btnItem}>
            <MCIcon
              name="cast"
              size={20}
              style={[style.icon, {backgroundColor: 'gray'}]}
              color={'silver'}
            />
          </View>
          <View style={style.btnItem}>
            <OIcon
              name="star"
              size={30}
              style={[style.icon, {backgroundColor: '#ed9349'}]}
              color={'#fff'}
            />
          </View>

          <View style={style.btnItem}>
            <MCIcon
              name="play"
              size={50}
              style={[style.icon, {backgroundColor: '#bf5d0d'}]}
              color={'#fff'}
            />
          </View>

          <View style={style.btnItem}>
            <MCIcon
              name="sleep"
              size={30}
              style={[style.icon, {backgroundColor: '#ed9349'}]}
              color={'#fff'}
            />
          </View>

          <View style={style.btnItem}>
            <MCIcon
              name="share-variant"
              size={20}
              style={[style.icon, {backgroundColor: '#ed9349'}]}
              color={'#fff'}
            />
          </View>
        </View>
      </View>
    </>
  );
};

export default inject(
  'ThemeStore',
  'DataStore',
  'LanguageStore',
)(observer(FullScreenControls));
