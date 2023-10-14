import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  ActivityIndicator,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Header from '../../components/setting/Header';
import ChangeColorModal from '../../components/setting/ChangeColorModal';
import ChangeLanguageModal from '../../components/setting/ChangeLanguageModal';
import {useTranslation} from 'react-i18next';
import Db from '../../config/Db';
import VersionNumber from 'react-native-version-number';

const Index = ({ThemeStore}) => {
  const {t, i18n} = useTranslation();
  const [isVisiableChangeColorModal, setVisiableChangeColorModal] =
    useState(false);
  const [isVisiableChangeLanguageModal, setVisiableChangeLanguageModal] =
    useState(false);
  // const [isVisiableTermsModal, setVisiableTermsModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('');
  const theme = ThemeStore.currentMode;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [isVisiablePrivacyModal, setVisiablePrivacyModal] = useState(false);

  const setLanguage = data => {
    setCurrentLanguage(data);
  };

  useEffect(() => {
    Db.ref('/app/config/social').on('value', snapshot => {
      const data = snapshot.val();
      setData(data);
    });

    setTimeout(() => {
      setLoading(false);
    }, 1000);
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
      color: theme === 'light' ? '#667781' : '#FF8F00',
      fontSize: 15,
    },
    setting_content_center: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      paddingHorizontal: 10,
      paddingVertical: 10,
    },
    setting_content_seperator: {
      borderTopWidth: 4,
      borderColor: theme === 'light' ? '#fff' : '#111B21',
    },
    setting_content_item: {
      paddingVertical: 10,
    },
    setting_content_title: {
      fontSize: 15,
      fontWeight: '500',
      color: theme === 'light' ? '#111b21' : '#d1d7db',
    },
    setting_content_description: {
      paddingTop: 2,
      fontSize: 13,
      color: theme === 'light' ? '#3b4a54' : '#8696a0',
    },
    bottomContent: {
      paddingBottom: 150,
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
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

  const openInstagramProfile = () => {
    const instagramUsername = data.instagram; // İlgili Instagram kullanıcı adını burada belirtin

    // Instagram profili açma bağlantısı oluşturun
    const instagramURL = `instagram://user?username=${instagramUsername}`;

    Linking.canOpenURL(instagramURL)
      .then(supported => {
        if (supported) {
          Linking.openURL(instagramURL);
        } else {
          // Instagram uygulaması yoksa, kullanıcının tarayıcıda profili görmesi için bir web bağlantısı oluşturun
          const instagramWebURL = `https://www.instagram.com/${instagramUsername}`;
          Linking.openURL(instagramWebURL);
        }
      })
      .catch(error => {
        console.error('Instagram profili açılırken bir hata oluştu:', error);
      });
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
        {loading ? (
          <View style={style.loading}>
            <ActivityIndicator size={50} color={'#FF8F00'} />
          </View>
        ) : (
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
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={() => setVisiableChangeColorModal(true)}>
                      <Text style={style.setting_content_title}>
                        {t('setting.darkModeBtn')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {theme === 'light'
                          ? t('setting.darkModeBtnDescription.descriptionLight')
                          : t('setting.darkModeBtnDescription.descriptionDark')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={() => setVisiableChangeLanguageModal(true)}>
                      <Text style={style.setting_content_title}>
                        {t('setting.languageModeBtn')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {currentLanguage === 'default'
                          ? t('setting.languageModeBtnDescription.default')
                          : t('setting.languageModeBtnDescription.title')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={style.contact_container}>
                  <View style={style.setting_content_header}>
                    <Text style={style.setting_content_header_title}>
                      {t('setting.contact.title')}
                    </Text>
                  </View>
                  <View style={style.setting_content_center}>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={sendEmail}>
                      <Text style={style.setting_content_title}>
                        {t('setting.contact.contactUsLabel')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {t('setting.contact.contactUsDescription')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={openInstagramProfile}>
                      <Text style={style.setting_content_title}>
                        {t('setting.contact.instagramTitle')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {t('setting.contact.instagramDescription')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={openTerms}>
                      <Text style={style.setting_content_title}>
                        {t('setting.contact.termsTitle')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {t('setting.contact.termsDescription')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={openPrivacy}>
                      <Text style={style.setting_content_title}>
                        {t('setting.contact.privacyTitle')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {t('setting.contact.privacyDescription')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={[style.contact_container, style.bottomContent]}>
                  <View style={style.setting_content_header}>
                    <Text style={style.setting_content_header_title}>
                      {t('setting.app.title')}
                    </Text>
                  </View>
                  <View style={style.setting_content_center}>
                    <TouchableOpacity
                      style={style.setting_content_item}
                      onPress={() => setVisiableChangeColorModal(true)}>
                      <Text style={style.setting_content_title}>
                        {t('setting.app.versionTitle')}
                      </Text>
                      <Text style={style.setting_content_description}>
                        {VersionNumber.appVersion} -{' '}
                        {t('setting.app.versionDescription')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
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

export default inject('PlayerStore', 'ThemeStore')(observer(Index));
