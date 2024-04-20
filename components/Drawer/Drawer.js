import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Pressable, Image, ScrollView, StatusBar } from 'react-native';
import { observer, inject } from 'mobx-react';
import OIcon from 'react-native-vector-icons/Octicons';
import MIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MI from 'react-native-vector-icons/MaterialIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import SleepModal from '../shared/SleepModal';
import { getremainingTime } from '../../helper/helper';
import { useTranslation } from 'react-i18next';
import { InstagramProfile } from '../../env';
import { useDrawerStatus } from '@react-navigation/drawer';
import { Color, FontFamily } from '../../GlobalStyles';
import RatingModal from '../shared/RatingModal';
import SendReport from '../shared/SendReport';
import PremiumIcon from '../shared/PremiumIcon';

const Drawer = ({ navigation, ThemeStore, SleepStore, PlayerStore, PremiumStore }) => {
  const theme = ThemeStore.currentMode;
  const premium = PremiumStore.premium;




  const { t } = useTranslation();
  const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);
  const [isDrawerOpen, setisDrawerOpen] = useState(useDrawerStatus() === 'open');
  const [ratingModal, setRatingModal] = useState(false);
  const [ReportModal, setReportModal] = useState(false);

  const openSendReport = () => {
    setRatingModal(false)
    setTimeout(() => {
        setReportModal(true)
    }, 500)
}

  useEffect(() => {
    setisDrawerOpen(!isDrawerOpen)
    if (isDrawerOpen) {
      PlayerStore.hideBar();
    }
    else {
      PlayerStore.showBar();
    }
  }, [useDrawerStatus()])


  const style = StyleSheet.create({
    content: {
      //paddingVertical: 20,
      height: '100%',
      backgroundColor: theme === 'light' ? 'white' : '#222E35',
    },
    header: {
      height: 80,
      paddingHorizontal: 15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerRight: {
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
      height: 80,
      width: 80,
    },
    body: {
      // paddingTop: 25,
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
    headerSeperator: {
      borderColor: '#dcdedf',
      borderWidth: 0.3,
    },
    contentSeperator: {
      marginVertical: 10,
      borderColor: '#dcdedf',
      borderWidth: 0.3,
    },
    title: {
      color: theme === 'light' ? Color.primaryColor : '#fff',
      fontFamily : FontFamily.circularStd,
      fontSize: 20,
    },

    headerButton: {
      padding: 5
    },
    customIcon: {
      height: 20,
      width: 20
    }
  });
  const changeCurrentTheme = () => {
    if (ThemeStore.currentMode === 'light') {
      ThemeStore.updateTheme('dark');
    } else {
      ThemeStore.updateTheme('light');
    }
  };

  const openSleepModal = () => {
    setVisiableSleepModal(true)
    navigation.closeDrawer()
  }
  return (
    <>
      <StatusBar
        backgroundColor={theme === 'light' ? !isDrawerOpen ? Color.white0 : Color.primaryColor : '#222E35'}
        barStyle={theme === 'light' ? !isDrawerOpen ? 'dark-content' : 'light-content' : 'light-content'}
      />
      <View style={style.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={style.header}>
            <View style={style.headerRight}>
              <View style={style.logoContent}>
                <Text style={style.title}>{ t('app_title') }</Text>
              </View>
            </View>
            <View style={style.headerLeft}>
              <Pressable style={style.headerButton} android_ripple={{ color: '#ccc', borderless: true }}
                onPress={() => navigation.navigate('Search')}>
                <OIcon name="search" style={style.itemIcon} />
              </Pressable>
            </View>
          </View>
          {!premium && (
              <Pressable
                style={style.contentItem}
                android_ripple={{ color: '#ccc' }}
                onPress={() => {
                  navigation.navigate('Premium')
                  navigation.closeDrawer()
                }}>
                <View style={style.left}>
                  <MIcon name="crown" style={style.itemIcon} />
                </View>
                <View style={style.right}>
                  <Text style={style.itemText}>{ t('drawer.PremiumBtnTitle') }</Text>
                </View>
              </Pressable>
            )}
          <View style={style.headerSeperator}></View>
          <View style={style.body}>
            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => navigation.navigate('Home')}>
              <View style={style.left}>
                <Image source={theme === 'light' ? require('../../assets/logo_dark.png') : require('../../assets/logo_light.png')} style={style.customIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>{t('drawer.allChanellBtn')}</Text>
              </View>
            </Pressable>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => navigation.navigate('Favorite')}>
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
              android_ripple={{ color: '#ccc' }}
              onPress={() => navigation.navigate('Local')}>
              <View style={style.left}>
                <MIcon name="playlist-music-outline" style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>
                  Yerel
                </Text>
              </View>
            </Pressable>

            <View style={style.contentSeperator}></View>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                navigation.navigate('Mode')
                navigation.closeDrawer()
              }}>
              <View style={style.left}>
                {
                  theme === 'light' ?
                    <Feather name={'sun'} style={style.itemIcon} />
                    :
                    <FontAwesome6 name='moon' style={style.itemIcon} />
                }

              </View>
              <View style={style.right}>
                <Text style={style.itemText}>{t('drawer.ThemeBtn')}</Text>
              </View>
            </Pressable>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                navigation.navigate('Language')
                navigation.closeDrawer()
              }
              }>
              <View style={style.left}>
                <MI name={'language'} style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>{t('drawer.appLanguageBtn')}</Text>
              </View>
            </Pressable>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                premium
                  ? openSleepModal()
                  : navigation.navigate('Buy'); navigation.closeDrawer();
              }}>
              <View style={style.left}>
                <MIcon name={SleepStore.sleepCounter < 1 ? 'timer-off-outline' : 'timer-outline'} style={style.itemIcon} />
                <PremiumIcon />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>
                  {t('drawer.sleepModeBtn')} {premium && ' - '}
                  {premium &&
                    (SleepStore.sleepCounter < 1
                      ? t('drawer.sleepModeClosed')
                      : getremainingTime(SleepStore.sleepCounter))}
                </Text>
              </View>
            </Pressable>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                navigation.navigate('Settings')
                navigation.closeDrawer()
              }}>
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
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                navigation.closeDrawer()
                setRatingModal(true)
              }}>
              <View style={style.left}>
                <OIcon name="star" style={style.itemIcon} />
              </View>
              <View style={style.right}>
                <Text style={style.itemText}>{t('drawer.commentWriteBtn')}</Text>
              </View>
            </Pressable>

            <Pressable
              style={style.contentItem}
              android_ripple={{ color: '#ccc' }}
              onPress={() => {
                InstagramProfile()
                navigation.closeDrawer()
              }}>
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
            <RatingModal open={ratingModal} close={openSendReport} />
            <SendReport open={ReportModal} close={() => setReportModal(false)} />
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default inject(
  'ThemeStore',
  'SleepStore',
  'PremiumStore',
  'PlayerStore',
)(observer(Drawer));
