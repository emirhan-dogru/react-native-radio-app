import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {observer, inject} from 'mobx-react';
import RewardAds from '../shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/5394559848';

const Header = ({ThemeStore, AdStore}) => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const theme = ThemeStore.currentMode;

  const navigate = async () => {
    AdStore.decrementCounter();
    if (AdStore.adCounter < 1) {
      await RewardAds(reward_id);
      AdStore.resetCounter();
    }
    navigation.goBack();
  };

  const style = StyleSheet.create({
    header: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      backgroundColor: theme === 'light' ? '#FF8F00' : '#222E35',
    },
    content: {
      flexDirection: 'row',
    },
    search_icon: {
      paddingRight: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      flex: 1,
      // height: 40,
      paddingLeft: 15,

      fontSize: 21,
      fontWeight: '600',
      color: theme === 'light' ? '#fff' : '#d1d7db',
    },
  });

  return (
    <View style={style.header}>
      <View style={style.content}>
        <TouchableOpacity style={style.search_icon} onPress={navigate}>
          <Icon
            name="arrow-left"
            color={theme === 'light' ? '#fff' : '#d1d7db'}
            size={20}
          />
        </TouchableOpacity>

        <Text style={style.title}>{t('setting.title')}</Text>
      </View>
    </View>
  );
};

export default inject('ThemeStore', 'AdStore')(observer(Header));
