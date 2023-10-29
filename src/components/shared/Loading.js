import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {observer, inject} from 'mobx-react';
import {useNavigation} from '@react-navigation/native';
import Db from '../../config/Db';
import VersionNumber from 'react-native-version-number';

const Loading = ({ThemeStore, DataStore, LanguageStore}) => {
  const {currentMode} = ThemeStore;
  const style = StyleSheet.create({
    content: {
      flex: 1,
      backgroundColor: currentMode === 'light' ? '#FF8F00' : '#222E35',
      flexDirection: 'column',
    },
    logo_content: {
      flex: 12,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    logo_title: {
      fontSize: 45,
      fontWeight: '900',
      color: '#fff',
    },
    loading_content: {
      flex: 10,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },

    indicator_content: {
      paddingVertical: 35,
    },
    version_content: {
      paddingBottom: 10,
    },
    version_text: {
      color: currentMode === 'light' ? '#fff' : '#8696a0',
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

    setTimeout(() => {
      navigation.navigate('Home');
    }, 4000);
  }, []);

  return (
    <>
      <View style={style.content}>
        <View style={style.logo_content}>
          <Text style={style.logo_title}>RadioFm</Text>
        </View>

        <View style={style.loading_content}>
          <View style={style.indicator_content}>
            <ActivityIndicator
              animating={true}
              color={currentMode === 'light' ? '#fff' : '#FF8F00'}
              size={50}
            />
          </View>
          <View style={style.version_content}>
            <Text style={style.version_text}>{VersionNumber.appVersion}</Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default inject(
  'ThemeStore',
  'DataStore',
  'LanguageStore',
)(observer(Loading));
