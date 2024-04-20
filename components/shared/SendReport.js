import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  Pressable,
  TextInput,
} from 'react-native';
import Modal from 'react-native-modal';
import { useTranslation } from 'react-i18next';
import { Color, FontFamily, FontSize } from '../../GlobalStyles';
import { SendMail } from '../../env';

const SendReport = ({ open, close }) => {
  const { t } = useTranslation();
  const [buttonDisabled, setButtonDisabled] = useState(true)

  const styles = useMemo(() => StyleSheet.create({
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: '#fff',
      width: Dimensions.get('window').width - 40,
      height: 450,
      paddingTop: 30,
      borderRadius: 10,
    },
    modalTop: {
      alignItems: 'center',
      paddingHorizontal: 25,
    },

    descriptionContent: {
      height: 150
    },


    topIcon: {
      width: 60,
      height: 60
    },
    modalTitle: {
      marginTop: 10,
      marginBottom: 5,
      fontSize: FontSize.size_5xl,
      fontWeight: 'bold',
      fontFamily: FontFamily.circularStd,
      color: '#000',
      textAlign: 'center',
    },

    modalBottom: {
      alignItems: 'flex-start',
      paddingHorizontal: 25,
      marginTop: 5,
    },

    modalBtnContent: {
      paddingHorizontal: 15,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 5,
      width: '100%',
      height: 50,
      marginTop: 20
    },

    modalBtnText: {
      color: '#fff',
      fontSize: FontSize.size_5xl,
      fontFamily: FontFamily.circularStd,
      textAlign: 'center'
    },

    cancelBtn: {
      backgroundColor: '#000'
    },
    textArea: {
      backgroundColor: '#0001',
      width: '100%',
      padding: 10,
      height: 125,
      textAlignVertical: 'top',
      fontFamily: FontFamily.textSRegular,
      color: '#000',
      fontSize: 15
    }
  }), []);


  const [description, setDescription] = useState("")

  useEffect(() => {
    if (description.length > 0 && description.trim() !== "") {
        setButtonDisabled(false)
    }
    else {
        setButtonDisabled(true)
    }
}, [description])

  const sendReport = () => {
    if (description.length > 0 && description.trim() !== "") {
      close()
      setTimeout(() => {
        SendMail(t('senReportModal.mailTitle'), description)
        setDescription("")
      }, 500)
    }
  }





  return (
    <Modal
      isVisible={open}
      onTouchOutside={close}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.5}
      backdropColor="black"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalTop}>
            <Image source={require('../../assets/thinking.png')} style={styles.topIcon} />

            <Text style={styles.modalTitle}>{ t('senReportModal.title') }</Text>


          </View>
          <View style={styles.modalBottom}>
            <TextInput
              selectionColor={'#2282bf'}
              style={styles.textArea}
              multiline={true}
              placeholder={ t('senReportModal.placeholder') }
              placeholderTextColor="gray"
              numberOfLines={6}
              onChangeText={(text) => setDescription(text)}
              value={description} />
            <Pressable android_ripple={{color: '#ccc'}}  style={[styles.modalBtnContent, { backgroundColor: buttonDisabled ? Color.disabledColor : Color.primaryColor }]} disabled={buttonDisabled} onPress={sendReport}>
              <Text style={styles.modalBtnText}>{ t('senReportModal.sendButton') }</Text>

            </Pressable>
            <Pressable android_ripple={{color: '#ccc'}} style={[styles.modalBtnContent, styles.cancelBtn]} onPress={() => close()}>
              <Text style={styles.modalBtnText}>{ t('senReportModal.cancelButton') }</Text>

            </Pressable>

          </View>
        </View>

      </View>
    </Modal>
  );
};

export default SendReport;
