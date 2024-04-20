import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  Image,
  Pressable,
  ImageBackground,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Octicons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { observer, inject } from 'mobx-react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Adverts from "../middleware/Adverts"
import { convertFirstLetterToUpperCase } from '../helper/helper';
import SleepModal from '../components/shared/SleepModal';
import Share from 'react-native-share';
import { useTranslation } from 'react-i18next';
import { playStoreFullUrl } from '../env';
import { CastButton, useRemoteMediaClient } from 'react-native-google-cast'
import { Color } from '../GlobalStyles';
import { BlurView } from '@react-native-community/blur';
import SmallBannerAds from '../components/Ads/SmallBannerAds';
import PremiumIcon from '../components/shared/PremiumIcon';
import ConnectionModal from '../components/shared/ConnectionModal';

const FullScreenControls = ({ ThemeStore, DataStore, PlayerStore, SleepStore , PremiumStore , route }) => {
  const data = route.params?.data;
  const theme = ThemeStore.currentMode;
  const {  pause } = PlayerStore;
  const { premium } = PremiumStore;

  const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);
  const [Blur, setBlur] = useState(false);
  const { t } = useTranslation();
  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      Adverts("ca-app-pub-7806664132415144/8425143051");
      PlayerStore.hideBar();
      return () => {
      };
    }, []),
  );

  const style = StyleSheet.create({
    container: {
      paddingTop : StatusBar.currentHeight,
      flexDirection: 'column',
      flex: 1,
      justifyContent: 'center',
    },
    header: {
      paddingHorizontal: 10,
      // paddingVertical: 20,
      backgroundColor: !Blur ? Color.darkSecondaryColor : 'transparent',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    content: {
      backgroundColor: !Blur ? Color.darkSecondaryColor : 'transparent',
      flex: 11
    },
    search_icon: {
      position: 'absolute',
      padding: 4,
      top: 10,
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
  });



  const index = DataStore.favoriteChanells.findIndex(channel => channel.radio_id === data.radio_id);

  const shareContent = {
    title: t('share.title'),
    message: t('share.message'),
    url: playStoreFullUrl(),
  };

  const shareApp = async () => {
    try {
      const result = await Share.open(shareContent);
    } catch (error) {
      console.log('Paylaşım hatası:', error);
    }
  };

  const client = useRemoteMediaClient()
  if (client) {
    // Send the media to your Cast device as soon as we connect to a device
    // (though you'll probably want to call this later once user clicks on a video or something)
    client.loadMedia({
      mediaInfo: {
        contentUrl: "https://trkvz-radyolar.ercdn.net/asporradyo/playlist.m3u8", // Radyo URL'si
        contentType: 'application/x-mpegURL'
      },
    })
  }
  

  return (
    <>
    <ImageBackground source={{
      uri: data.radio_image,
    }} resizeMode="cover" style={style.container}
    onLoad={() => {
      setTimeout(() => {
        setBlur(true)
      }, 100);
    }}
    >
      <StatusBar
        translucent
        backgroundColor="rgba(0, 0, 0, 0)" // Arka plan görüntüsü ile aynı renk (şeffaf)
        barStyle="light-content" // Metin rengini beyaz yapar
      />
      {
        Blur && (
          <BlurView
          style={{ position: "absolute", top: 0, left: 0, bottom: 0, right: 0 }}
          blurType="thickMaterialDark"
          blurAmount={15}
        />
        )
      }
      
      <View style={style.header}>
        <Text style={style.title}>{data.radio_name.toUpperCase()}</Text>

        <Pressable
          style={style.search_icon}
          onPress={() => {
            setBlur(false)
            DataStore.playerShown = true;
            setTimeout(() => {
              navigation.goBack();
            }, 100);
         
          }}
          android_ripple={{ color: '#ccc', borderless: true }}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#fff' : '#d1d7db'}
            size={30}
          />
        </Pressable>
      </View>
      <View style={style.content}>
        <View style={style.image_content}>
          <Image
            source={{
              uri: data.radio_image,
            }}
            style={style.banner_image}
          />
        </View>

        <View style={style.description_content}>
          <Text style={style.description_title}>
            {data.radio_name.toUpperCase()}
          </Text>
          <Text style={style.description_d}>
            {data.genre.toUpperCase()},{' '}
            {convertFirstLetterToUpperCase(data.country_name)}
          </Text>
        </View>

        <View style={style.bottom_btn}>
          <Pressable android_ripple={{ color: '#ccc', borderless: true }}
            style={style.btnItem}>
            {/* <MCIcon
              name="cast"
              size={20}
              style={[style.icon, { backgroundColor: 'gray' }]}
              color={'silver'}
            /> */}
            <View style={{backgroundColor :Color.disabledColor , borderRadius : 100 , padding : 10}}>
            <CastButton style={{width: 20, height: 20, tintColor: 'white' }} />
            </View>
            
          </Pressable>
          
          <Pressable
            android_ripple={{ color: '#ccc', borderless: true }}
            style={style.btnItem}
            onPress={() => DataStore.updateFavorites(data)}>
            <OIcon
              name={index !== -1 ? 'star-fill' : 'star'}
              size={30}
              style={[style.icon, { backgroundColor: Color.disabledColor }]}
              color={'#fff'}
            />
          </Pressable>

          <View style={style.btnItem}>
            <Pressable
              android_ripple={{ color: '#ccc', borderless: true }}
              onPress={() => {
                PlayerStore.getPause() ? PlayerStore.Play() : PlayerStore.Pause()
              } }>
              {pause ? (
                <MCIcon
                  name="play"
                  size={50}
                  style={[
                    style.icon,
                    {
                      backgroundColor: theme === 'light' ? Color.primaryColor : '#000',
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
                      backgroundColor: theme === 'light' ? Color.primaryColor : '#000',
                    },
                  ]}
                  color={theme === 'light' ? '#fff' : '#d36c28'}
                />
              )}
            </Pressable>

            {PlayerStore.isLoading() && (
              <ActivityIndicator
                color={'#fff'}
                size={100}
                style={style.indacator}
              />
            )}
          </View>

          <Pressable
            style={style.btnItem}
            android_ripple={{ color: '#ccc', borderless: true }}
            onPress={() => {
              premium
                ? setVisiableSleepModal(true)
                : navigation.navigate('Buy');
            }}>
            <MCIcon
              name={SleepStore.sleepCounter < 1 ? 'timer-off-outline' : 'timer-outline'}
              size={30}
              style={[
                style.icon,
                { backgroundColor: Color.disabledColor },
              ]}
              color={'#fff'}
            />
            <PremiumIcon right={0} top={-5} />
          </Pressable>

          <Pressable
            style={style.btnItem}
            android_ripple={{ color: '#ccc', borderless: true }}
            onPress={shareApp}>
            <MCIcon
              name="share-variant"
              size={20}
              style={[style.icon, { backgroundColor: Color.disabledColor }]}
              color={'#fff'}
            />
          </Pressable>
        </View>
      </View>
      <SleepModal
        isOpen={isVisiableSleepModal}
        closeModal={() => setVisiableSleepModal(false)}
      />
    </ImageBackground>
        <SmallBannerAds unitId={"ca-app-pub-7806664132415144/4971051575"} />
        <ConnectionModal />
</>
  );
};

export default inject(
  'ThemeStore',
  'DataStore',
  'PlayerStore',
  'SleepStore',
  'PremiumStore'
)(observer(FullScreenControls));
