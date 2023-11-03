import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  Pressable,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Header from '../../components/setting/Header';
import ChangeColorModal from '../../components/setting/ChangeColorModal';
import ChangeLanguageModal from '../../components/setting/ChangeLanguageModal';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import Db from '../../config/Db';
import VersionNumber from 'react-native-version-number';
import SleepModal from '../../components/setting/SleepModal';
import {getremainingTime, openInstagramProfile} from '../../helpers';

const Index = ({ThemeStore, route, SleepStore, DataStore}) => {
  const {t, i18n} = useTranslation();
  const premium = DataStore.premium;
  const navigation = useNavigation();
  const [isVisiableChangeColorModal, setVisiableChangeColorModal] =
    useState(false);
  const [isVisiableChangeLanguageModal, setVisiableChangeLanguageModal] =
    useState(false);
  // const [isVisiableTermsModal, setVisiableTermsModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('');
  const theme = ThemeStore.currentMode;
  const [data, setData] = useState([]);
  // const [isVisiablePrivacyModal, setVisiablePrivacyModal] = useState(false);
  const [isVisiableSleepModal, setVisiableSleepModal] = useState(false);

  const setLanguage = data => {
    setCurrentLanguage(data);
  };

  useEffect(() => {
    Db.ref('/app/config/social').on('value', snapshot => {
      const data = snapshot.val();
      setData(data);
    });

    const appLanguage = route.params?.appLanguage;
    const appTheme = route.params?.appTheme;
    if (appLanguage) {
      setTimeout(() => {
        setVisiableChangeLanguageModal(true);
      }, 500);
    } else if (appTheme) {
      setTimeout(() => {
        setVisiableChangeColorModal(true);
      }, 500);
    }
  }, []);

  const style = StyleSheet.create({
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      backgroundColor: '#fff',
      //backgroundColor: '#CFD8DC',
      flex: 1,
    },
    container: {
      //paddingHorizontal: 10,
    },
    setting_content: {},
    setting_container: {},
    setting_content_header: {
      backgroundColor: theme === 'light' ? '#f0f2f5' : '#222E35',
      paddingHorizontal: 10,
      paddingVertical: 10,
    },
    setting_content_header_title: {
      fontFamily: 'Roboto-Light',
      color: theme === 'light' ? '#667781' : '#FF8F00',
      fontSize: 15,
    },
    setting_content_center: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
    },
    setting_content_seperator: {
      // borderTopWidth: 4,
      borderColor: theme === 'light' ? '#fff' : '#111B21',
    },
    setting_content_item: {
      paddingVertical: 10,
      paddingHorizontal: 10,
    },
    setting_content_title: {
      fontFamily: 'Roboto-Medium',
      fontSize: 15,
      //fontWeight: '500',
      color: theme === 'light' ? '#111b21' : '#d1d7db',
    },
    setting_content_title_free: {
      fontFamily: 'Roboto-Medium',
      fontSize: 15,
      color: theme === 'light' ? '#ccc' : '#3f6377',
    },
    setting_content_description: {
      fontFamily: 'Roboto-Regular',
      paddingTop: 2,
      fontSize: 13,
      color: theme === 'light' ? '#3b4a54' : '#8696a0',
    },
    setting_content_description_free: {
      fontFamily: 'Roboto-Regular',
      paddingTop: 2,
      fontSize: 13,
      color: theme === 'light' ? '#ccc' : '#3f6377',
    },
    bottomContent: {
      paddingBottom: 150,
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
    },
    proIcon: {
      fontFamily: 'Roboto-Bold',
      zIndex: 100,
      position: 'absolute',
      right: 10,
      top: 20,
      backgroundColor: 'red',
      color: '#fff',
      borderRadius: 5,
      padding: 2,
      fontSize: 13,
      paddingHorizontal: 5,
    },
  });

  const sendEmail = () => {
    // E-posta adresi ve konu başlığını tanımlayın
    const email = data.mail;

    // mailto bağlantısı oluşturun
    const mailtoLink = `mailto:${email}`;

    // Linki açın
    Linking.openURL(mailtoLink);
  };

  const openTerms = () => {
    const PrivacyWebURL = `https://testapi.tracya.com.tr/terms/${i18n.language}/`;
    Linking.openURL(PrivacyWebURL);
  };

  const openPrivacy = () => {
    const PrivacyWebURL = `https://testapi.tracya.com.tr/privacy/${i18n.language}/`;
    Linking.openURL(PrivacyWebURL);
  };

  return (
    <>
      <View style={style.content}>
        <Header />
        <View style={style.container}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}>
            <View>
              <View style={style.setting_container}>
                <View style={style.setting_content_seperator}>
                  <View style={style.setting_content_header}>
                    <Text style={style.setting_content_header_title}>
                      {t('setting.title')}
                    </Text>
                  </View>
                </View>
                <View style={style.setting_content_center}>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={() => setVisiableChangeColorModal(true)}>
                    <Text style={style.setting_content_title}>
                      {t('setting.darkModeBtn')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {theme === 'light'
                        ? t('setting.darkModeBtnDescription.descriptionLight')
                        : t('setting.darkModeBtnDescription.descriptionDark')}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={() => setVisiableChangeLanguageModal(true)}>
                    <Text style={style.setting_content_title}>
                      {t('setting.languageModeBtn')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {currentLanguage === 'default'
                        ? t('setting.languageModeBtnDescription.default')
                        : t('setting.languageModeBtnDescription.title')}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={() =>
                      premium
                        ? setVisiableSleepModal(true)
                        : navigation.navigate('Paywall')
                    }>
                    {!premium && <Text style={style.proIcon}>Premium</Text>}
                    <Text
                      style={
                        premium
                          ? style.setting_content_title
                          : style.setting_content_title_free
                      }>
                      {t('setting.sleepModeBtn')}
                    </Text>
                    <Text
                      style={
                        premium
                          ? style.setting_content_description
                          : style.setting_content_description_free
                      }>
                      {SleepStore.sleepCounter < 1
                        ? t('setting.sleepModeClosed')
                        : getremainingTime(SleepStore.sleepCounter)}
                    </Text>
                  </Pressable>
                </View>
              </View>
              <View style={style.contact_container}>
                <View style={style.setting_content_header}>
                  <Text style={style.setting_content_header_title}>
                    {t('setting.contact.title')}
                  </Text>
                </View>
                <View style={style.setting_content_center}>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={sendEmail}>
                    <Text style={style.setting_content_title}>
                      {t('setting.contact.contactUsLabel')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {t('setting.contact.contactUsDescription')}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={() =>
                      openInstagramProfile(DataStore.instagramUrl)
                    }>
                    <Text style={style.setting_content_title}>
                      {t('setting.contact.instagramTitle')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {t('setting.contact.instagramDescription')}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={openTerms}>
                    <Text style={style.setting_content_title}>
                      {t('setting.contact.termsTitle')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {t('setting.contact.termsDescription')}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={openPrivacy}>
                    <Text style={style.setting_content_title}>
                      {t('setting.contact.privacyTitle')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {t('setting.contact.privacyDescription')}
                    </Text>
                  </Pressable>
                </View>
              </View>
              <View style={[style.contact_container, style.bottomContent]}>
                <View style={style.setting_content_header}>
                  <Text style={style.setting_content_header_title}>
                    {t('setting.app.title')}
                  </Text>
                </View>
                <View style={style.setting_content_center}>
                  <Pressable
                    style={style.setting_content_item}
                    android_ripple={{color: '#ccc'}}
                    onPress={() => setVisiableChangeColorModal(true)}>
                    <Text style={style.setting_content_title}>
                      {t('setting.app.versionTitle')}
                    </Text>
                    <Text style={style.setting_content_description}>
                      {VersionNumber.appVersion} -{' '}
                      {t('setting.app.versionDescription')}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>

      <ChangeColorModal
        isOpen={isVisiableChangeColorModal}
        closeModal={() => setVisiableChangeColorModal(false)}
      />

      <ChangeLanguageModal
        isOpen={isVisiableChangeLanguageModal}
        closeModal={() => setVisiableChangeLanguageModal(false)}
        setLanguage={setLanguage}
      />

      <SleepModal
        isOpen={isVisiableSleepModal}
        closeModal={() => setVisiableSleepModal(false)}
      />
      {/* <TermsModal
        isOpen={isVisiableTermsModal}
        closeModal={() => setVisiableTermsModal(false)}
      />
      <PrivacyModal
        isOpen={isVisiablePrivacyModal}
        closeModal={() => setVisiablePrivacyModal(false)}
      /> */}
    </>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
  'SleepStore',
  'DataStore',
)(observer(Index));
