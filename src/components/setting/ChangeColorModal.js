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
  },
});

const ChangeColorModal = ({isOpen, closeModal}) => {
  const [currentMode, setCurrentMode] = useState('first');
  const [visiable, setVisiable] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('theme').then(theme => {
      if (theme) {
        setCurrentMode(theme);
      } else {
        setCurrentMode('default');
      }
    });
  }, []);

  useEffect(() => {
    console.log('mode değişti : ' + currentMode);
    if (currentMode === 'default') {
      AsyncStorage.removeItem('theme');
    } else {
      AsyncStorage.setItem('theme', currentMode);
    }
    closeModal();
  }, [currentMode]);

  return (
    <Modal
      isVisible={isOpen}
      onModalShow={() => setChecked('first')} // Modal içeriğine tıklanınca seçili değeri sıfırlar
      onTouchOutside={closeModal} // Şeffaf kısma tıklanınca modalı kapatır
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Karanlık modu</Text>
          </View>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentMode('dark')}>
            <RadioButton
              value="dark"
              status={currentMode === 'dark' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>Açık</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentMode('light')}>
            <RadioButton
              value="light"
              status={currentMode === 'light' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>Kapalı</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalRow}
            onPress={() => setCurrentMode('default')}>
            <RadioButton
              value="default"
              status={currentMode === 'default' ? 'checked' : 'unchecked'}
            />
            <Text style={styles.contentTitle}>Sistem Varsayılanı</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ChangeColorModal;
