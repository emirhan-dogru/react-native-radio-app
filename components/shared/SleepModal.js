import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';
import {getremainingTime} from '../../helper/helper';


const ChangeLanguageModal = ({isOpen, closeModal, ThemeStore, SleepStore}) => {
  const {currentMode} = ThemeStore;
  const {t} = useTranslation();


  const styles = StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: currentMode === 'light' ? '#fff' : '#3B4A54',
      width: Dimensions.get('window').width - 80, // Modal genişliğini ayarlayabilirsiniz

      paddingVertical: 20,
      borderRadius: 10,
    },
    header: {
      paddingHorizontal: 20,
      marginBottom: 10,
    },
    headerTitle: {
      fontSize: 17,
      color: currentMode === 'light' ? '#000' : '#fff',
      fontWeight: '600',
    },
    modalRow: {
      paddingHorizontal: 20,
      marginBottom: 10,
    },
    contentTitle: {
      paddingVertical: 10,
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
              {/* {t('setting.languageModeModal.title')} */}
              {t('sleepModal.title')}{' '}
              {SleepStore.sleepCounter < 1
                ? t('sleepModal.closed')
                : getremainingTime(SleepStore.sleepCounter)}
            </Text>
          </View>

          <Pressable
            android_ripple={{color: '#ccc'}}
            style={styles.modalRow}
            onPress={() => SleepStore.addSleepTime(60)}>
            <Text style={styles.contentTitle}>
            {t('sleepModal.firstBtn')}
            </Text>
          </Pressable>

          <Pressable
            android_ripple={{color: '#ccc'}}
            style={styles.modalRow}
            onPress={() => SleepStore.addSleepTime(300)}>
            <Text style={styles.contentTitle}>
            {t('sleepModal.SecondBtn')}
            </Text>
          </Pressable>

          <Pressable
            android_ripple={{color: '#ccc'}}
            style={styles.modalRow}
            onPress={() => SleepStore.addSleepTime(1800)}>
            <Text style={styles.contentTitle}>
            {t('sleepModal.Thirdbtn')}
            </Text>
          </Pressable>

          <Pressable
            android_ripple={{color: '#ccc'}}
            style={styles.modalRow}
            onPress={() => SleepStore.removeSleepTime()}>
            <Text style={styles.contentTitle}>
            {t('sleepModal.fourthBtn')}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default inject(
  'ThemeStore',
  'SleepStore',
)(observer(ChangeLanguageModal));
