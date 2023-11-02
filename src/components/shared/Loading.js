import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, ActivityIndicator, Image} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {observer, inject} from 'mobx-react';
import {useNavigation} from '@react-navigation/native';
import Db from '../../config/Db';
import VersionNumber from 'react-native-version-number';
import axios from 'axios';

const Loading = ({ThemeStore, DataStore, LanguageStore}) => {
  const {currentMode} = ThemeStore;
  const style = StyleSheet.create({
    content: {
      flex: 1,
      backgroundColor: currentMode === 'light' ? '#fff' : '#222E35',
      justifyContent: 'center',
      alignItems: 'center',
    },

    logo: {
      height: 90,
      width: 125,
    },

    indicator: {
      position: 'absolute',
      bottom: 60,
      color: currentMode === 'light' ? '#ff8e01' : '#8696a0',
    },
    version_text: {
      position: 'absolute',
      bottom: 10,
      color: currentMode === 'light' ? '#ff8e01' : '#8696a0',
      fontSize: 15,
    },
  });

  const navigation = useNavigation();

  useEffect(() => {
    Db.ref('/app/version').on('value', snapshot => {
      const updatedVersion = snapshot.val().updatedVersion;

      DataStore.googlePlayUrl = snapshot.val().googlePlayUrl;

      Db.ref('/app/config/social').on('value', Socialsnapshot => {
        DataStore.instagramUrl = Socialsnapshot.val().instagram;
      });

      if (updatedVersion > VersionNumber.buildVersion) {
        DataStore.newVersion = true;
        DataStore.currentVersion = snapshot.val().currentVersion;
      }
    });

    axios
      .get('http://ip-api.com/json')
      .then(response => {
        const country = response.data.country.toLowerCase();
        DataStore.country = country;
      })
      .catch(error => {
        console.error('Ülke kodu alınamadı', error);
      });

    setTimeout(() => {
      navigation.navigate('Home');
    }, 4000);
  }, []);

  return (
    <>
      <View style={style.content}>
        <Image
          style={style.logo}
          source={require('../../../assets/logo/loader_logo.png')}
        />
        <ActivityIndicator
          style={style.indicator}
          animating={true}
          color={currentMode === 'light' ? '#ff8e01' : '#FF8F00'}
          size={50}
        />
        <Text style={style.version_text}>{VersionNumber.appVersion}</Text>
      </View>
      {/* <View style={style.content}>
        <View style={style.logo_content}>
          <Image
            style={style.logo_title}
            source={require('../../../assets/logo/loader_logo.png')}
          />
        </View>

        <View style={style.loading_content}>
          <View style={style.indicator_content}>
            <ActivityIndicator
              animating={true}
              color={currentMode === 'light' ? '#ff8e01' : '#FF8F00'}
              size={50}
            />
          </View>
          <View style={style.version_content}>
            <Text style={style.version_text}>{VersionNumber.appVersion}</Text>
          </View>
        </View>
      </View> */}
    </>
  );
};

export default inject(
  'ThemeStore',
  'DataStore',
  'LanguageStore',
)(observer(Loading));
