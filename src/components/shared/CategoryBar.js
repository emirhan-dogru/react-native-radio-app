import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helpers';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

const CategoryBar = ({item}) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const style = StyleSheet.create({
    content: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      backgroundColor: '#E5E5E5',
      marginRight: 7,
      borderRadius: 5,
    },
    categoryItem: {},
    item_text: {
      color: '#000',
      fontFamily: 'Roboto-Medium',
    },
  });
  return (
    <>
      <TouchableOpacity
        style={style.content}
        onPress={() =>
          navigation.navigate('FilterDetail', {
            ...item,
            title: item.title[i18n.language],
          })
        }>
        <Text style={style.item_text}>
          {convertFirstLetterToUpperCase(item.title[i18n.language])}
        </Text>
      </TouchableOpacity>
    </>
  );
};

export default CategoryBar;
