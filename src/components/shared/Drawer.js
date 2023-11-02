import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, Pressable, Image} from 'react-native';
import {observer, inject} from 'mobx-react';
import FAIcon from 'react-native-vector-icons/FontAwesome5';
import OIcon from 'react-native-vector-icons/Octicons';
import MIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import RewardAds from '../shared/RewardAds';
import SleepModal from '../setting/SleepModal';
import {
  getremainingTime,
  openGooglePlay,
  openInstagramProfile,
} from '../../helpers';
import {useTranslation} from 'react-i18next';

const reward_id = 'ca-app-pub-7806664132415144/1961785139';

const Drawer = ({navigation, ThemeStore, AdStore, SleepStore, DataStore}) => {
  const theme = ThemeStore.currentMode;
  const premium = DataStore.premium;
  const {t} = useTranslation();
  const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);
  const style = StyleSheet.create({
    content: {
      paddingVertical: 20,
      height: '100%',
      backgroundColor: theme === 'light' ? 'white' : '#222E35',
    },
    header: {
      paddingHorizontal: 15,
    },
    headerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    headerIcon: {
      fontSize: 30,
    },
    lightIcon: {
      fontSize: 30,
      color: theme === 'light' ? '#dcdedf' : '#fff',
    },
    darkIcon: {
      fontSize: 30,
      color: theme === 'light' ? '#dcdedf' : '#fff',
    },
    logoContent: {
      textAlign: 'center',
      justifyContent: 'center',
    },
    logo: {
      height: 25,
      width: 120,
    },
    body: {
      paddingTop: 25,
    },

    contentItem: {
      flexDirection: 'row',
    },
    left: {
      flex: 1,
      justifyContent: 'center',
      paddingLeft: 15,
    },
    itemIcon: {
      fontSize: 20,
      color: theme === 'light' ? '#000' : '#fff',
    },
    proIcon: {
      zIndex: 100,
      position: 'absolute',
      right: 0,
      top: 0,
      backgroundColor: theme === 'light' ? '#fff' : 'red',
      color: theme === 'light' ? 'red' : '#ccc',
      borderRadius: 5,
      padding: 2,
      fontSize: 9,
      paddingHorizontal: 5,
    },
    right: {
      flex: 6,
      paddingVertical: 10,
    },
    itemText: {
      fontFamily: 'Lato-Regular',
      fontSize: 15,
      color: theme === 'light' ? '#000' : '#fff',
      fontWeight: '600',
      paddingVertical: 5,
    },
    contentSeperator: {
      marginVertical: 10,
      borderColor: '#dcdedf',
      borderWidth: 0.3,
    },

    proColor: {
      color: theme === 'light' ? '#b2b2b2' : '#3D4450',
    },
  });
  const changeCurrentTheme = () => {
    if (ThemeStore.currentMode === 'light') {
      ThemeStore.updateTheme('dark');
    } else {
      ThemeStore.updateTheme('light');
    }
  };

  const navigateLocation = async (navigateName, data = null) => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1 && !premium) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.navigate(navigateName, data);
  };

  return (
    <>
      <View style={style.content}>
        <View style={style.header}>
          <View style={style.headerContent}>
            <View style={style.logoContent}>
              {premium ? (
                theme === 'light' ? (
                  <Image
                    style={style.logo}
                    source={require('../../../assets/logo/logo_premium_dark.png')}
                  />
                ) : (
                  <Image
                    style={style.logo}
                    source={require('../../../assets/logo/logo_premium_light.png')}
                  />
                )
              ) : theme === 'light' ? (
                <Image
                  style={style.logo}
                  source={require('../../../assets/logo/logo_dark.png')}
                />
              ) : (
                <Image
                  style={style.logo}
                  source={require('../../../assets/logo/logo_light.png')}
                />
              )}
            </View>
          </View>
        </View>
        <View style={style.body}>
          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => navigateLocation('HomeIndex')}>
            <View style={style.left}>
              <MIcon name="radio" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>{t('drawer.allChanellBtn')}</Text>
            </View>
          </Pressable>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => navigateLocation('Favorite')}>
            <View style={style.left}>
              <OIcon name="heart" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>
                {t('drawer.FavoriteChanellBtn')}
              </Text>
            </View>
          </Pressable>

          <View style={style.contentSeperator}></View>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => navigateLocation('SettingIndex', {appTheme: true})}>
            <View style={style.left}>
              <MIcon name="theme-light-dark" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>Görünüm</Text>
            </View>
          </Pressable>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() =>
              navigateLocation('SettingIndex', {appLanguage: true})
            }>
            <View style={style.left}>
              <IonIcon name="language" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>{t('drawer.appLanguageBtn')}</Text>
            </View>
          </Pressable>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => {
              premium
                ? setVisiableSleepModal(true)
                : navigation.navigate('Paywall');
              //  navigateLocation('SettingIndex', {appLanguage: false})
            }}>
            <View style={style.left}>
              <FAIcon name="moon" style={[style.itemIcon, style.proColor]} />
              {!premium && <Text style={style.proIcon}>Pro</Text>}
            </View>
            <View style={style.right}>
              <Text style={[style.itemText, style.proColor]}>
                {t('drawer.sleepModeBtn')} {premium && ' -'}
                {premium &&
                  (SleepStore.sleepCounter < 1
                    ? t('drawer.sleepModeClosed')
                    : getremainingTime(SleepStore.sleepCounter))}
              </Text>
            </View>
          </Pressable>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => navigateLocation('SettingIndex')}>
            <View style={style.left}>
              <IonIcon name="settings-outline" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>{t('drawer.settingsBtn')}</Text>
            </View>
          </Pressable>

          <View style={style.contentSeperator}></View>

          {!premium && (
            <Pressable
              style={style.contentItem}
              android_ripple={{color: '#ccc'}}
              onPress={() => navigateLocation('Paywall')}>
              <View style={style.left}>
                <MIcon name="progress-star" style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>RadioFm Premium</Text>
              </View>
            </Pressable>
          )}

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => openGooglePlay(DataStore.googlePlayUrl)}>
            <View style={style.left}>
              <OIcon name="star" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>{t('drawer.commentWriteBtn')}</Text>
            </View>
          </Pressable>

          <Pressable
            style={style.contentItem}
            android_ripple={{color: '#ccc'}}
            onPress={() => openInstagramProfile(DataStore.instagramUrl)}>
            <View style={style.left}>
              <OIcon name="hash" style={style.itemIcon} />
            </View>
            <View style={style.right}>
              <Text style={style.itemText}>{t('drawer.followWeBtn')}</Text>
            </View>
          </Pressable>
          <SleepModal
            isOpen={isVisiableSleepModal}
            closeModal={() => setVisiableSleepModal(false)}
          />
        </View>
      </View>
    </>
  );
};

export default inject(
  'ThemeStore',
  'AdStore',
  'SleepStore',
  'DataStore',
)(observer(Drawer));
