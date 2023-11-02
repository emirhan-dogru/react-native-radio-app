import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  Pressable,
  Image,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import Modal from 'react-native-modal';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {firebase} from '@react-native-firebase/database';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import OIcon from 'react-native-vector-icons/Octicons';
import {observer, inject} from 'mobx-react';
import RewardAds from '../shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/1961785139';

const Header = ({ThemeStore, AdStore, DataStore}) => {
  const {currentMode} = ThemeStore;
  const premium = DataStore.premium;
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
    if (AdStore.adCounter < 1 && !premium) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.navigate('SearchIndex');
  };

  const navigateSettingIndex = async () => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1 && !premium) {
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
      paddingTop: 15,
      paddingHorizontal: 15,
      paddingBottom: 15,

      backgroundColor: currentMode === 'light' ? '#fff' : '#222E35',
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logo: {
      marginLeft: 15,
      height: 25,
      width: 120,
    },
    premium_btn: {
      position: 'absolute',
      right: 30,
    },
    premium_btn_text: {
      color: '#fff',
      fontFamily: 'Lato-Regular',
      paddingHorizontal: 5,
      paddingVertical: 2,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: '#ccc',
      backgroundColor: currentMode === 'light' ? 'orange' : '#3e5460',
    },
    name: {
      fontFamily: 'Lato-Thin',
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
    drawerBar: {
      fontSize: 25,
      color: currentMode === 'light' ? '#000' : '#fff',
      paddingVertical: 5,
    },
    searchIcon: {
      fontSize: 20,
      color: currentMode === 'light' ? '#000' : '#fff',
      paddingVertical: 5,
    },
  });

  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
          <Pressable
            onPress={() => navigation.openDrawer()}
            style={style.contentItem}
            android_ripple={{color: '#ccc', borderless: true}}>
            <OIcon name="three-bars" style={style.drawerBar} />
          </Pressable>
          {premium ? (
            currentMode === 'light' ? (
              <Image
                style={style.logo}
                source={require('../../../assets/logo/logo_premium_dark.png')}
              />
            ) : (
              <Image
                style={style.logo}
                source={require('../../../assets/logo/logo_premium_light.png')}
              />
            )
          ) : currentMode === 'light' ? (
            <Image
              style={style.logo}
              source={require('../../../assets/logo/logo_dark.png')}
            />
          ) : (
            <Image
              style={style.logo}
              source={require('../../../assets/logo/logo_light.png')}
            />
          )}
        </View>
        <View></View>
        <View style={style.right}>
          {/* {!premium && (
            <Pressable
              style={style.premium_btn}
              onPress={() => navigation.navigate('Paywall')}
              android_ripple={{color: '#ccc'}}>
              <Text style={style.premium_btn_text}>Premium</Text>
            </Pressable>
          )} */}

          <Pressable
            style={style.header_btn}
            onPress={navigateSearchIndex}
            android_ripple={{color: '#ccc', borderless: true}}>
            <OIcon name="search" style={style.searchIcon} />
          </Pressable>

          {/* <TouchableOpacity
            style={style.header_btn}
            onPress={navigateSettingIndex}>
            <Icon name="cog" size={19} color="#fff" />
          </TouchableOpacity> */}
        </View>
      </View>
      {/* <Modal isVisible={visiable}>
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
      </Modal> */}
    </>
  );
};

export default inject('ThemeStore', 'AdStore', 'DataStore')(observer(Header));
