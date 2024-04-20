import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import Modal from 'react-native-modal';
import { useTranslation } from 'react-i18next';
import { FontFamily, FontSize } from '../../GlobalStyles';
import NetInfo from '@react-native-community/netinfo';
import { PlayerStore } from '../../store/Player';

const ConnectionModal = () => {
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
      height: 350,
      alignItems: 'center',
      justifyContent :'center',
      borderRadius: 50,
    },


    text: {
      fontSize: FontSize.size_13xl,
      width: 250,
      textAlign :'center',
      fontFamily : FontFamily.circularStd,
      fontWeight :'bold',
      color: '#3a3a3a',
      marginBottom : 20,
      textTransform : 'uppercase',
      lineHeight :40
    },

  }), []);

  const [networkStatus , setNetworkStatus] = useState(true);

  useEffect(() => {
    NetInfo.addEventListener(state => {
      if (state.isConnected) {
        PlayerStore.Play();
        setNetworkStatus(true);
      } else {
        PlayerStore.Pause();
        setNetworkStatus(false);
      }
    });
  } , [])

  return (
    <Modal
      isVisible={!networkStatus}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5} // Modal dışındaki arkaplanın şeffaflık değeri
      backdropColor="black" // Modal dışındaki arkaplan rengi
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>

          <Image source={require('../../assets/wifi.png')} />
          <Text style={styles.text}>{ t('connectionModal.title') }</Text>
        </View>

      </View>
    </Modal>
  );
};

export default ConnectionModal;
