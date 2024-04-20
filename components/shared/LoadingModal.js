import React, { useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  ToastAndroid,
} from 'react-native';
import Modal from 'react-native-modal';
import { useTranslation } from 'react-i18next';
import { FontFamily, FontSize } from '../../GlobalStyles';
import axios from 'axios';
import { FIREBASE_KEY, playStoreUrl } from '../../env';
import VersionNumber from 'react-native-version-number';

const LoadingModal = ({ open, close }) => {
  const { t } = useTranslation();

  const styles = useMemo(() => StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: '#fff',
      width: Dimensions.get('window').width - 40,
      height: 60,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingLeft: 20,
    },


    text: {
      fontSize: FontSize.textSRegular_size,
      marginLeft: 20,
      textAlign: 'center',
      fontFamily: FontFamily.textSRegular,
      color: '#0007',
    },

  }), []);

  const clientVersion = VersionNumber.buildVersion;

  useEffect(() => {
    if (open) {
      axios.get(FIREBASE_KEY + '/app/version.json')
      .then(response => {
        setTimeout(() => {
          if (response.data.updatedVersion > clientVersion) {
            close()
            setTimeout(() => {
              playStoreUrl();
            }, 500);
          }
          else {
            ToastAndroid.showWithGravity(t('LoadingModal.noUpdate'), ToastAndroid.LONG, ToastAndroid.BOTTOM);
            close()
          }
          
        }, 5000)
      })
      .catch(error => {
        setTimeout(() => {
          ToastAndroid.showWithGravity(t('LoadingModal.noUpdate'), ToastAndroid.LONG, ToastAndroid.BOTTOM);
          close()
        }, 5000)
      })
     
    }

  }, [open])

  return (

    <Modal
      isVisible={open}
      onTouchOutside={close}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
      onBackdropPress={close}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <ActivityIndicator size={40} color={'#2282bf'} />
          <Text style={styles.text}>{ t('LoadingModal.loader') }</Text>
        </View>

      </View>
    </Modal>

  );
};

export default LoadingModal;
