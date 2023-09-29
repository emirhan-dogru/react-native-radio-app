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

import * as RNLocalize from 'react-native-localize';

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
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
    color: '#000',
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
    color: '#000',
  },
});

const ChangeLanguageModal = ({isOpen, closeModal}) => {
  const {i18n} = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('language').then(language => {
      if (language) {
        setCurrentLanguage(language);
      } else {
        setCurrentLanguage('default');
      }
    });
  }, []);

  useEffect(() => {
    if (currentLanguage === 'default') {
      AsyncStorage.removeItem('language');
      const preferredLocale = RNLocalize.getLocales()[0];
      let currentLanguage = '';
      if (preferredLocale.languageCode === 'tr') {
        currentLanguage = 'tr';
      } else {
        currentLanguage = 'en';
      }
      i18n.changeLanguage(currentLanguage);
    } else {
      AsyncStorage.setItem('language', currentLanguage);
      i18n.changeLanguage(currentLanguage);
    }
    closeModal();
  }, [currentLanguage]);

  return (
    <Modal
      isVisible={isOpen}
      onTouchOutside={closeModal} // Şeffaf kısma tıklanınca modalı kapatır
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Uygulama dili</Text>
          </View>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentLanguage('tr')}>
            <RadioButton
              value="tr"
              status={currentLanguage === 'tr' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>Türkçe</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentLanguage('en')}>
            <RadioButton
              value="en"
              status={currentLanguage === 'en' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>İngilizce</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentLanguage('default')}>
            <RadioButton
              value="default"
              status={currentLanguage === 'default' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>Sistem Varsayılanı</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ChangeLanguageModal;
