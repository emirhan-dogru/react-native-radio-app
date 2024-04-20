import React, { useEffect } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { observer, inject } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Color } from '../GlobalStyles';
import { DataServices } from '../bootstrapper/Data';
import { addEventListener } from "@react-native-community/netinfo";
import { useNavigation } from '@react-navigation/native';
import { DataStore } from '../store/Data';


const Connection = ({ThemeStore, PlayerStore }) => {
  const { currentMode } = ThemeStore;
  const { t } = useTranslation();
  const navigation = useNavigation();

  useEffect(() => {
    PlayerStore.closePlayer();

    addEventListener(state => {
      if (state.isConnected) {
        DataServices().then((result) => {
          if (result.success) {
            DataStore.refreshhomepageChanells = true;
            navigation.navigate('Home');
        } 
        })
      }
    });

  }, []);

  const style = StyleSheet.create({
    content: {
      flex: 1,
      backgroundColor: currentMode === 'light' ? Color.primaryColor : Color.darkPrimaryColor,
      flexDirection: 'column',
    },
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    eTitle: {
      fontSize: 25,
      fontWeight: '600',
      color: currentMode === 'light' ? '#111b21' : '#d1d7db',
      textAlign: 'center',
      paddingHorizontal: 20,
    },
    eDescription: {
      color: currentMode === 'light' ? '#3b4a54' : '#8696a0',
      textAlign: 'center',
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
  });

  return (
    <>
      <View style={style.content}>
        <View style={style.container}>
          <Text style={style.eTitle}>{t('connectionModal.title')}</Text>
          <Text style={style.eDescription}>{t('connectionModal.description')}</Text>
        </View>

        <View style={style.loading_content}>
          <View style={style.indicator_content}>
            <ActivityIndicator
              animating={true}
              color={currentMode === 'light' ? '#fff' : Color.googleİndicatorColor}
              size={50}
            />
          </View>
          <View style={style.version_content}>
            <Text style={style.version_text}></Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default inject('ThemeStore', 'PlayerStore')(observer(Connection));
