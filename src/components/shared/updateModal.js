import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  Linking,
  Platform,
} from 'react-native';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Db from '../../config/Db';

const updateModal = ({isOpen, ThemeStore, DataStore}) => {
  const {currentMode} = ThemeStore;
  const {t, i18n} = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const styles = StyleSheet.create({
    loading: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: currentMode === 'light' ? '#fff' : '#3B4A54',
      width: Dimensions.get('window').width - 40, // Modal genişliğini ayarlayabilirsiniz
      height: 200,
      paddingHorizontal: 20,
      paddingVertical: 15,
      borderRadius: 10,
    },
    header: {
      marginBottom: 1,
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
    content: {
      paddingTop: 10,
    },
    text: {
      fontSize: 13,
      lineHeight: 19,
      color: currentMode === 'light' ? '#000' : '#fff',
    },
    company: {
      color: currentMode === 'light' ? '#000' : '#fff',
      fontWeight: 'bold',
    },
    updateBtn: {
      marginTop: 20,
      backgroundColor: 'orange',
      height: 35,
      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
    },
    updateBtnText: {
      fontSize: 15,
      textAlign: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      fontWeight: '700',
      color: currentMode === 'light' ? '#000' : '#fff',
    },
  });

  const openGooglePlay = () => {
    if (Platform.OS === 'android') {
      Linking.openURL(`market://details?id=${DataStore.googlePlayUrl}`);
    }
  };

  return (
    <Modal
      isVisible={isOpen}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {t('updateModal.title')} [{DataStore.currentVersion}]
            </Text>
          </View>

          <View style={styles.content}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <Text style={styles.text}>
                {t('updateModal.description')}{' '}
                <Text style={styles.company}>{t('updateModal.company')}</Text>
              </Text>
              <TouchableOpacity
                style={styles.updateBtn}
                onPress={openGooglePlay}>
                <Text style={styles.updateBtnText}>
                  <Icon name="google-play" size={15} style={{padding: 20}} />{' '}
                  {t('updateModal.updateBtn')}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default inject('ThemeStore', 'DataStore')(observer(updateModal));
