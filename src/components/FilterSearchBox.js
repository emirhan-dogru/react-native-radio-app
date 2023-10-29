import React, {useState} from 'react';
import {View, StyleSheet, Text, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';

const FilterSearchBox = ({ThemeStore}) => {
  const theme = ThemeStore.currentMode;
  const {t} = useTranslation();
  const navigation = useNavigation();

  const style = StyleSheet.create({
    header: {
      justifyContent: 'space-between',
      flexDirection: 'column',
      paddingHorizontal: 5,
      paddingTop: 30,
    },
    name: {
      color: theme === 'light' ? '#111b21' : '#d1d7db',
      fontWeight: '900',
      fontSize: 20,
    },
    searchContent: {
      paddingTop: 10,
      width: '100%',
      paddingVertical: 30,
    },
    search_btn: {
      backgroundColor: theme === 'light' ? '#f0f2f5' : '#222E35',
      padding: 10,
      borderRadius: 5,
      color: '#00001',
      width: '100%',
      paddingLeft: 40,
    },
    search_placeholder: {
      fontSize: 17,
      fontWeight: 'normal',
      color: theme === 'light' ? '#667781' : '#8696a0',
    },
    search_icon: {
      fontWeight: '100',
      position: 'absolute',
      top: 23,
      left: 12,
      color: theme === 'light' ? '#000' : '#8696a0',
      fontSize: 17,
    },
  });

  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
          <Text style={style.name}>{t('filter.searchLabel')}</Text>
        </View>
        <View style={style.searchContent}>
          <Pressable
            onPress={() => navigation.navigate('SearchIndex')}
            style={style.search_btn}>
            <Text style={style.search_placeholder}>
              {' '}
              {t('filter.searchBtnText')}
            </Text>
          </Pressable>
          <Icon name="search" style={style.search_icon} />
        </View>
      </View>
    </>
  );
};

export default inject('ThemeStore')(observer(FilterSearchBox));
