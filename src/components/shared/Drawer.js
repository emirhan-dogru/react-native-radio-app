import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, Pressable} from 'react-native';
import {observer, inject} from 'mobx-react';
import FAIcon from 'react-native-vector-icons/FontAwesome5';
import OIcon from 'react-native-vector-icons/Octicons';
import MIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import RewardAds from '../shared/RewardAds';
import SleepModal from '../setting/SleepModal';
import LinearGradient from 'react-native-linear-gradient';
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
    },
    header: {
      paddingHorizontal: 20,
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
      fontFamily: 'Lato-Light',
      fontSize: 21,
      //fontWeight: 'bold',
      color: theme === 'light' ? '#dcdedf' : '#fff',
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
      paddingLeft: 20,
    },
    itemIcon: {
      fontSize: 20,
      color: theme === 'light' ? '#dcdedf' : '#fff',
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
      fontSize: 19,
      color: theme === 'light' ? '#dcdedf' : '#fff',
      fontWeight: '600',
    },
    contentSeperator: {
      marginHorizontal: 20,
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
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={[
          theme === 'light' ? 'tomato' : '#222E35',
          theme === 'light' ? '#FF8F00' : '#222E35',
        ]}>
        <View style={style.content}>
          <View style={style.header}>
            <View style={style.headerContent}>
              <View style={style.headerContentItem}>
                <Pressable
                  onPress={() => navigation.closeDrawer()}
                  style={style.contentItem}
                  android_ripple={{color: '#ccc', borderless: true}}>
                  <MIcon
                    name={'close'}
                    size={35}
                    color={theme === 'light' ? '#6b3d3d' : '#ccc'}
                  />
                </Pressable>
              </View>
              <View style={style.logoContent}>
                <Text style={style.logo}>RadioFm</Text>
              </View>
              <View style={style.headerContentItem}>
                <Pressable
                  onPress={changeCurrentTheme}
                  style={style.contentItem}
                  android_ripple={{color: '#ccc', borderless: true}}>
                  {ThemeStore.currentMode === 'light' ? (
                    <FeatherIcon name={'sunset'} style={style.darkIcon} />
                  ) : (
                    <IonIcon name={'sunny-outline'} style={style.lightIcon} />
                  )}
                </Pressable>
              </View>
            </View>
          </View>
          <View style={style.body}>
            {!premium && (
              <Pressable
                style={style.contentItem}
                android_ripple={{color: '#ccc'}}
                onPress={() => navigateLocation('Paywall')}>
                <View style={style.left}>
                  <MIcon name="progress-star" style={style.itemIcon} />
                </View>
                <View style={style.right}>
                  <Text style={style.itemText}>Premium</Text>
                </View>
              </Pressable>
            )}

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

            <Pressable
              style={style.contentItem}
              android_ripple={{color: '#ccc'}}
              onPress={() => navigateLocation('Category')}>
              <View style={style.left}>
                <IonIcon name="pricetag-outline" style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>
                  {t('drawer.CategoryChanellBtn')}
                </Text>
              </View>
            </Pressable>

            <View style={style.contentSeperator}></View>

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
                <Text style={style.itemText}>
                  {t('drawer.appLanguageBtn')} - {t('drawer.appLanguage')}
                </Text>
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

            <Pressable
              style={style.contentItem}
              android_ripple={{color: '#ccc'}}
              onPress={() => openGooglePlay(DataStore.googlePlayUrl)}>
              <View style={style.left}>
                <OIcon name="star" style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>
                  {t('drawer.commentWriteBtn')}
                </Text>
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
      </LinearGradient>
    </>
  );
};

export default inject(
  'ThemeStore',
  'AdStore',
  'SleepStore',
  'DataStore',
)(observer(Drawer));
