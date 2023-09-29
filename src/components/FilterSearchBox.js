import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const FilterSearchBox = props => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  return (
    <>
      <View style={style.header}>
        <View style={style.left}>
          <Text style={style.name}>{t('filter.searchLabel')}</Text>
        </View>
        <View style={style.searchContent}>
          <TouchableOpacity
            onPress={() => navigation.navigate('SearchIndex')}
            style={style.search_btn}>
            <Text style={style.search_placeholder}>
              {' '}
              {t('filter.searchBtnText')}
            </Text>
          </TouchableOpacity>
          <Icon
            name="search"
            color={'#000'}
            style={style.search_icon}
            size={20}
          />
        </View>
      </View>
    </>
  );
};

const style = StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'column',
    paddingHorizontal: 5,
    paddingTop: 30,
  },
  name: {
    color: 'white',
    fontWeight: '900',
    fontSize: 20,
  },
  searchContent: {
    paddingTop: 10,
    width: '100%',
    paddingVertical: 30,
  },
  search_btn: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    color: '#00001',
    width: '100%',
    paddingLeft: 35,
  },
  search_placeholder: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  search_icon: {
    fontWeight: '100',
    position: 'absolute',
    top: 22,
    left: 9,
  },
});

export default FilterSearchBox;
