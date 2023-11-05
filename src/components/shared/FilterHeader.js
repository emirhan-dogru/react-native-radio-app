import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/Octicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';
import RewardAds from '../shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/5394559848';

const FilterHeader = ({ThemeStore, AdStore, DataStore}) => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const theme = ThemeStore.currentMode;
  const premium = DataStore.premium;

  const navigate = async () => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1 && !premium) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.goBack();
  };

  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      backgroundColor: theme === 'light' ? '#fff' : '#222E35',
    },
    content: {
      flexDirection: 'row',
    },
    search_icon: {
      padding: 4,
      alignItems: 'center',
      justifyContent: 'center',
      //  marginRight: 11,
    },
    title: {
      flex: 1,
      // height: 40,
      paddingLeft: 15,
      fontFamily: 'Roboto-Regular',
      fontSize: 21,
      color: theme === 'light' ? '#000' : '#d1d7db',
    },
  });

  return (
    <View style={style.header}>
      <View style={style.content}>
        <Pressable
          style={style.search_icon}
          onPress={navigate}
          android_ripple={{color: '#ccc', borderless: true}}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#000' : '#d1d7db'}
            size={25}
          />
        </Pressable>

        <Text style={style.title}>{t('filter.HeaderLabel')}</Text>
      </View>
    </View>
  );
};

export default inject(
  'ThemeStore',
  'AdStore',
  'DataStore',
)(observer(FilterHeader));
