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
} from 'react-native';
import Modal from 'react-native-modal';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {WebView} from 'react-native-webview';

const TermsModal = ({isOpen, closeModal, ThemeStore}) => {
  const {currentMode} = ThemeStore;
  const {t, i18n} = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Db.ref('/app/config/privacy').on('value', snapshot => {
      const data = snapshot.val();
      setData(data);
      setLoading(false);
    });
  }, []);

  const close = () => {
    closeModal();
  };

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
      height: 500,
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
    close_btn: {
      position: 'absolute',
      right: 0,
      top: 2,
    },
    close_icon: {
      fontSize: 17,
      color: currentMode === 'light' ? '#000' : '#fff',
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
      paddingBottom: 40,
      paddingTop: 15,
    },
    text: {
      lineHeight: 24,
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
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {t('setting.contact.privacyModal.title')}
            </Text>
            <TouchableOpacity style={styles.close_btn} onPress={close}>
              <Icon name="close" style={styles.close_icon} />
            </TouchableOpacity>
          </View>

          <WebView
            source={{
              uri: `https://testapi.tracya.com.tr/privacy/${i18n.language}/`,
            }}
            style={{flex: 1}}
          />

          {loading ? (
            <View style={styles.loading}>
              <ActivityIndicator size="large" />
            </View>
          ) : (
            <View style={styles.content}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}>
                <WebView
                  source={{
                    uri: 'https://google.com/',
                  }}
                  style={{flex: 1}}
                  injectedJavaScript={`
                  var style = document.createElement('style');
                  style.textContent = 'body { font-size: 150%; }';
                  document.head.appendChild(style);
                `}
                  javaScriptEnabled={true}
                />
              </ScrollView>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default inject('ThemeStore')(observer(TermsModal));
