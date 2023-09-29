import React, {useState} from 'react';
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

const style = StyleSheet.create({
  header: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: '#000',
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
    color: '#fff',
  },
});

const SearchFilter = props => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  return (
    <View style={style.header}>
      <View style={style.content}>
        <TouchableOpacity
          style={style.search_icon}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" color={'#fff'} size={20} />
        </TouchableOpacity>

        <Text style={style.title}>{t('setting.title')}</Text>
      </View>
    </View>
  );
};

export default SearchFilter;
