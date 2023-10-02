import React, {useState} from 'react';
import {View, StyleSheet, Text, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {observer, inject} from 'mobx-react';

const Loading = ({ThemeStore}) => {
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
      color: currentMode === 'light' ? '#fff' : '#222E35',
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
      color: currentMode === 'light' ? '#fff' : '#222E35',
      fontSize: 15,
    },
  });

  return (
    <>
      <View style={style.content}>
        <View style={style.logo_content}>
          <Text style={style.logo_title}>RadioFm</Text>
        </View>

        <View style={style.loading_content}>
          <View style={style.indicator_content}>
            <ActivityIndicator animating={true} color={'#fff'} size={50} />
          </View>
          <View style={style.version_content}>
            <Text style={style.version_text}>0.0.1</Text>
          </View>
        </View>
      </View>
    </>
  );
};

export default inject('ThemeStore')(observer(Loading));
