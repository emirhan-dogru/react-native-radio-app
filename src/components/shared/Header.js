import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import Modal from 'react-native-modal';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {firebase} from '@react-native-firebase/database';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {observer, inject} from 'mobx-react';
import RewardAds from '../shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/1961785139';

const Header = ({ThemeStore, AdStore}) => {
  const {currentMode} = ThemeStore;
  const [visiable, setVisiable] = useState(false);
  const navigation = useNavigation();
  const reference = firebase
    .app()
    .database(
      'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app/',
    );
  const currentUser = auth().currentUser;

  const save = (values, {setSubmitting, resetForm}) => {
    reference
      .ref('/data')
      .push()
      .set({
        name: values.name,
        url: values.url,
        uid: currentUser.uid,
      })
      .then(() => {
        alert('Kayıt İşlemi Başarılı');
        resetForm({});
        setVisiable(false);
      })
      .catch(e => {
        console.log(e.message);
        setSubmitting(false);
      });
  };

  const logout = () => {
    auth()
      .signOut()
      .then(() => console.log('User signed out!'));
  };

  const navigateSearchIndex = async () => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.navigate('SearchIndex');
  };

  const navigateSettingIndex = async () => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.navigate('SettingIndex');
  };

  const style = StyleSheet.create({
    header: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 5,
      paddingTop: 20,
      paddingHorizontal: 15,
      paddingBottom: 20,

      backgroundColor: currentMode === 'light' ? '#FF8F00' : '#222E35',
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    name: {
      color: 'white',
      fontWeight: '900',
      fontSize: 22,
    },
    logout_btn: {
      marginLeft: 10,
    },
    logout_text: {
      color: 'white',
      fontWeight: '500',
      fontSize: 17,
    },
    header_btn: {
      marginLeft: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },

    inputContainer: {
      marginBottom: 20,
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    formContainer: {
      width: '100%',
      paddingHorizontal: 30,
      justifyContent: 'center',
      paddingVertical: 30,
    },
    input: {
      backgroundColor: '#161616',
      width: '100%',
      padding: 10,
      borderRadius: 8,
      color: '#ddd',
    },
    btn: {
      paddingHorizontal: 5,
      paddingVertical: 10,
      backgroundColor: '#08d657',
      justifyContent: 'center',
      alignItems: 'center',
      width: 100,
      borderRadius: 5,
    },
    btn_text: {
      color: 'white',
      fontSize: 17,
      fontWeight: '700',
    },
    error: {
      fontSize: 13,
      color: 'orange',
    },
    closeContainer: {
      marginBottom: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    close_btn: {
      marginBottom: -150,
      borderWidth: 1,
      borderColor: 'white',
      borderRadius: 100,
      paddingVertical: 5,
      paddingHorizontal: 15,
    },
    closebtn_text: {
      fontSize: 21,
      color: '#fff',
      fontSize: 25,
      fontWeight: '700',
    },
  });

  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
          <Text style={style.name}>RadioFm</Text>
        </View>
        <View style={style.right}>
          {/* <TouchableOpacity
            style={style.header_btn}
            onPress={() => setVisiable(true)}>
            <Icon name="bell" size={15} color="#fff" />
          </TouchableOpacity> */}
          <TouchableOpacity
            style={style.header_btn}
            onPress={navigateSearchIndex}>
            <Icon name="search" size={19} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={style.header_btn}
            onPress={navigateSettingIndex}>
            <Icon name="cog" size={19} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
      <Modal isVisible={visiable}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: '#000',
              width: 400,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Formik
              initialValues={{
                name: '',
                url: '',
              }}
              onSubmit={save}
              validationSchema={Yup.object().shape({
                name: Yup.string().required('adres zorunludur'),
                url: Yup.string().required('yayın url zorunludur*'),
              })}>
              {({
                values,
                handleSubmit,
                errors,
                handleChange,
                isValid,
                isSubmitting,
              }) => (
                <View style={style.formContainer}>
                  <View style={style.inputContainer}>
                    <TextInput
                      value={values.name}
                      autoCapitalize="none"
                      placeholderTextColor={'#fff'}
                      onChangeText={handleChange('name')}
                      placeholder="Yayın adı"
                      style={style.input}
                    />
                    {errors.name && (
                      <Text style={style.error}>{errors.name}</Text>
                    )}
                  </View>

                  <View style={style.inputContainer}>
                    <TextInput
                      value={values.url}
                      autoCapitalize="none"
                      placeholderTextColor={'#fff'}
                      onChangeText={handleChange('url')}
                      placeholder="Yayın url"
                      style={style.input}
                    />
                    {errors.url && (
                      <Text style={style.error}>{errors.url}</Text>
                    )}
                  </View>

                  <View style={style.inputContainer}>
                    <TouchableOpacity
                      style={style.btn}
                      disabled={!isValid || isSubmitting}
                      onPress={handleSubmit}>
                      <Text style={style.btn_text}>Kaydet</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={style.closeContainer}>
                    <TouchableOpacity
                      style={style.close_btn}
                      onPress={() => setVisiable(false)}>
                      <Text style={style.closebtn_text}>X</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default inject('ThemeStore', 'AdStore')(observer(Header));
