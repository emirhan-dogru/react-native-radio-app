import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import {RadioButton} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';

import * as RNLocalize from 'react-native-localize';

const ChangeLanguageModal = ({isOpen, closeModal, ThemeStore, setLanguage}) => {
  const {currentMode} = ThemeStore;
  const {t, i18n} = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('language').then(language => {
      if (language) {
        setCurrentLanguage(language);
        setLanguage(language);
      } else {
        setCurrentLanguage('default');
        setLanguage('default');
      }
    });
  }, []);

  const changeLanguage = language => {
    if (language === 'default') {
      AsyncStorage.removeItem('language');
      const preferredLocale = RNLocalize.getLocales()[0];
      let currentLanguage = '';
      if (preferredLocale.languageCode === 'tr') {
        currentLanguage = 'tr';
      } else {
        currentLanguage = 'en';
      }
      i18n.changeLanguage(currentLanguage);
      setLanguage('default');
    } else {
      AsyncStorage.setItem('language', language);
      i18n.changeLanguage(language);
      setLanguage(language);
    }
    setCurrentLanguage(language);
  };

  const styles = StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: currentMode === 'light' ? '#fff' : '#3B4A54',
      width: Dimensions.get('window').width - 40, // Modal genişliğini ayarlayabilirsiniz
      paddingHorizontal: 20,
      paddingVertical: 20,
      borderRadius: 10,
    },
    header: {
      marginBottom: 10,
    },
    headerTitle: {
      fontSize: 17,
      color: currentMode === 'light' ? '#000' : '#fff',
      fontWeight: '600',
    },
    modalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    contentTitle: {
      marginLeft: 10,
      fontSize: 17,
      color: currentMode === 'light' ? '#000' : '#fff',
    },
  });

  return (
    <Modal
      isVisible={isOpen}
      onTouchOutside={closeModal} // Şeffaf kısma tıklanınca modalı kapatır
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
      onBackdropPress={closeModal}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {t('setting.languageModeModal.title')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => changeLanguage('tr')}>
            <RadioButton
              value="tr"
              status={currentLanguage === 'tr' ? 'checked' : 'unchecked'}
              color="#FF8F00"
              uncheckedColor={currentMode === 'light' ? '#000' : '#fff'}
            />
            <Text style={styles.contentTitle}>
              {t('setting.languageModeModal.radioTurkish')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => changeLanguage('en')}>
            <RadioButton
              value="en"
              status={currentLanguage === 'en' ? 'checked' : 'unchecked'}
              color="#FF8F00"
              uncheckedColor={currentMode === 'light' ? '#000' : '#fff'}
            />
            <Text style={styles.contentTitle}>
              {t('setting.languageModeModal.radioEnglish')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => changeLanguage('default')}>
            <RadioButton
              value="default"
              status={currentLanguage === 'default' ? 'checked' : 'unchecked'}
              color="#FF8F00"
              uncheckedColor={currentMode === 'light' ? '#000' : '#fff'}
            />
            <Text style={styles.contentTitle}>
              {t('setting.languageModeModal.radioDefault')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default inject('ThemeStore')(observer(ChangeLanguageModal));
