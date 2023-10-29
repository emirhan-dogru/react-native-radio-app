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
import {observer, inject} from 'mobx-react';
import {useTranslation} from 'react-i18next';

const ChangeColorModal = ({isOpen, closeModal, ThemeStore}) => {
  const {currentMode} = ThemeStore;
  const [activeMode, setActiveMode] = useState('');
  const {t} = useTranslation();

  useEffect(() => {
    setActiveMode(currentMode);
  }, []);

  const changeMode = mode => {
    setActiveMode(mode);
    ThemeStore.updateTheme(mode);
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
              {t('setting.darkModeModal.title')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => changeMode('light')}>
            <RadioButton
              value="light"
              status={activeMode === 'light' ? 'checked' : 'unchecked'}
              color="#FF8F00"
              uncheckedColor={currentMode === 'light' ? '#000' : '#fff'}
            />
            <Text style={styles.contentTitle}>
              {t('setting.darkModeModal.radioLight')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => changeMode('dark')}>
            <RadioButton
              value="dark"
              status={activeMode === 'dark' ? 'checked' : 'unchecked'}
              color="#FF8F00"
              uncheckedColor={currentMode === 'light' ? '#000' : '#fff'}
            />
            <Text style={styles.contentTitle}>
              {t('setting.darkModeModal.radioDark')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default inject('ThemeStore')(observer(ChangeColorModal));
