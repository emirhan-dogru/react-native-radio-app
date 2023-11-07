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
import {convertFirstLetterToUpperCase} from '../../helpers';
import SleepModal from '../setting/SleepModal';
import Share from 'react-native-share';
import {useTranslation} from 'react-i18next';
import StarterAds from '../shared/InterstitialAds';

const FullScreenControls = ({ThemeStore, DataStore, PlayerStore, route}) => {
  const data = route.params?.data;
  const theme = ThemeStore.currentMode;
  const {loading, pause} = PlayerStore;
  const premium = DataStore.premium;

  const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation();

  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      backgroundColor: '#d36c28',
    },
    content: {
      backgroundColor: '#d36c28',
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
      marginTop: premium ? 60 : 30,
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
    indacator: {
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      position: 'absolute',
    },
    proIcon: {
      zIndex: 100,
      position: 'absolute',
      right: 0,
      top: -5,
      backgroundColor: theme === 'light' ? '#fff' : 'red',
      color: theme === 'light' ? 'red' : '#ccc',
      borderRadius: 5,
      padding: 2,
      fontFamily: 'Roboto-Medium',
      fontSize: 9,
      paddingHorizontal: 5,
    },
  });

  // Örneğin 1 ile 100 arasında bir rastgele tamsayı almak için:
  const min = 0;
  const max = 2;
  const random = Math.floor(Math.random() * (max - min + 1)) + min;

  if (random === 0 && !premium) {
    StarterAds('ca-app-pub-7806664132415144/3199016628');
  }

  const index = DataStore.favorite.findIndex(channel => channel.id === data.id);

  const shareContent = {
    title: 'Uygulamayı Paylaş',
    message: t('share.message'),
    url: 'https://play.google.com/store/apps/details?id=com.novasoftware.radiofm',
  };

  const shareApp = async () => {
    try {
      const result = await Share.open(shareContent);
      console.log('Paylaşım sonucu:', result);
    } catch (error) {
      console.error('Paylaşım hatası:', error);
    }
  };

  return (
    <>
      <View style={style.header}>
        <Text style={style.title}>{data.title.toUpperCase()}</Text>

        <Pressable
          style={style.search_icon}
          onPress={() => {
            DataStore.playerShown = true;
            navigation.goBack();
          }}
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
              uri: data.image,
            }}
            style={style.banner_image}
          />
        </View>

        <View style={style.description_content}>
          <Text style={style.description_title}>
            Web ⋅ {data.title.toUpperCase()}
          </Text>
          <Text style={style.description_d}>
            {data.categoryName.toUpperCase()},{' '}
            {convertFirstLetterToUpperCase(data.country)}
          </Text>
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
          <Pressable
            android_ripple={{color: '#ccc', borderless: true}}
            style={style.btnItem}
            onPress={() => DataStore.likeOrDislike(data)}>
            <OIcon
              name={index !== -1 ? 'star-fill' : 'star'}
              size={30}
              style={[style.icon, {backgroundColor: '#ed9349'}]}
              color={'#fff'}
            />
          </Pressable>

          <View style={style.btnItem}>
            <Pressable
              android_ripple={{color: '#ccc', borderless: true}}
              onPress={() =>
                PlayerStore.pause
                  ? (PlayerStore.pause = false)
                  : (PlayerStore.pause = true)
              }>
              {pause ? (
                <MCIcon
                  name="play"
                  size={50}
                  style={[
                    style.icon,
                    {
                      backgroundColor: theme === 'light' ? '#bf5d0d' : '#000',
                    },
                  ]}
                  color={theme === 'light' ? '#fff' : '#d36c28'}
                />
              ) : (
                <MCIcon
                  name="pause"
                  size={50}
                  style={[
                    style.icon,
                    {
                      backgroundColor: theme === 'light' ? '#bf5d0d' : '#000',
                    },
                  ]}
                  color={theme === 'light' ? '#fff' : '#d36c28'}
                />
              )}
            </Pressable>

            {loading && (
              <ActivityIndicator
                color={'#fff'}
                size={100}
                style={style.indacator}
              />
            )}
          </View>

          <Pressable
            style={style.btnItem}
            android_ripple={{color: '#ccc', borderless: true}}
            onPress={() => {
              premium
                ? setVisiableSleepModal(true)
                : navigation.navigate('Paywall');
            }}>
            <MCIcon
              name="sleep"
              size={30}
              style={[
                style.icon,
                {backgroundColor: premium ? '#ed9349' : 'gray'},
              ]}
              color={premium ? '#fff' : 'silver'}
            />
            {!premium && <Text style={style.proIcon}>Pro</Text>}
          </Pressable>

          <Pressable
            style={style.btnItem}
            android_ripple={{color: '#ccc', borderless: true}}
            onPress={shareApp}>
            <MCIcon
              name="share-variant"
              size={20}
              style={[style.icon, {backgroundColor: '#ed9349'}]}
              color={'#fff'}
            />
          </Pressable>
        </View>
      </View>
      <SleepModal
        isOpen={isVisiableSleepModal}
        closeModal={() => setVisiableSleepModal(false)}
      />
    </>
  );
};

export default inject(
  'ThemeStore',
  'DataStore',
  'PlayerStore',
  'LanguageStore',
)(observer(FullScreenControls));
