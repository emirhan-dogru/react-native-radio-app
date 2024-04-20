import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Image, Text, Pressable} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helper/helper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Color } from '../../GlobalStyles';

const RadioList = ({PlayerStore, item, itemIndex, length, DataStore , ThemeStore}) => {
  const theme = ThemeStore.currentMode;
  const [recentSearches, setrecentSearches] = useState([]);
  useEffect(() => {
    getRecentSearchesStorage();
  }, []);

  const style = StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      paddingVertical: 5,
      paddingHorizontal: 15,
      marginBottom : (itemIndex === length - 1 &&  PlayerStore.player !== null) && 80,
      backgroundColor: item.radio_id === PlayerStore?.player?.radio_id
      ? Color.disabledColor
      : theme === 'light' ? Color.white0 : '#111B21'
    },
    left: {
      flex: 1,
      flexDirection: 'row',
    },
    content_image: {
      height: 45,
      width: 45,
      borderRadius: 200,
      resizeMode: 'contain',
    },
    description_area: {
      marginLeft: 10,
      justifyContent: 'center',
    },
    description_title: {
      fontFamily: 'Roboto-Bold',
      color: item.radio_id === PlayerStore?.player?.radio_id
      ? Color.white0
      : theme === 'light'
        ? '#3b4a54'
        : '#e9edef',
      fontSize: 17,
    },
    description_subtitle: {
      color: item.radio_id === PlayerStore?.player?.radio_id
        ? Color.white0
        : theme === 'light' ? '#3b4a54' : '#8696a0',
      fontSize: 11,
      fontWeight: 'normal',
      marginTop: 2,
    },
    right: {
      justifyContent: 'center',
    },
    icon: {
      color: item.radio_id === PlayerStore?.player?.radio_id
        ? Color.white0
        : theme === 'light' ? '#3b4a54' : 'silver'
    },
    active_icon: {
      color: item.radio_id === PlayerStore?.player?.radio_id
      ? Color.white0
      : Color.primaryColor,
    },
  });

  const openStream = item => {
    PlayerStore.savePlayer({item});

    const index = recentSearches.findIndex(channel => channel.radio_id === item.radio_id);

    if (index !== -1) {
      const data = [...recentSearches];
      data.splice(index, 1);
      const updatedSearchesData = [item, ...data];
      addRecentSearchesStorage(updatedSearchesData);
    } else {
      const updatedSearchesData = [item, ...recentSearches];
      addRecentSearchesStorage(updatedSearchesData);
    }
  };

  const addRecentSearchesStorage = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('recent-searches', jsonValue);
    } catch (e) {
      // saving error
     // console.log(e.message);
    }
  };

  const getRecentSearchesStorage = async () => {
    const value = await AsyncStorage.getItem('recent-searches');

    const recentSearched = JSON.parse(value) || [];
    setrecentSearches(recentSearched);
  };

 

  const index = DataStore.favoriteChanells.findIndex(channel => channel.radio_id === item.radio_id);

  return (
    <>
    <Pressable
      style={style.section_item}
      android_ripple={{color: '#ccc'}}
      onPress={() => openStream(item)}>
      <View style={style.left}>
        <View>
          <Image
            style={style.content_image}
            source={{
              uri: item.radio_image,
            }}
          />
        </View>
        <View style={style.description_area}>
          <Text style={style.description_title}>{item.radio_name}</Text>
          <Text style={style.description_subtitle}>
            <Text>
              {convertFirstLetterToUpperCase(item.country_name)} ⋅
              {item.country_name.toUpperCase()}
            </Text>
          </Text>
        </View>
      </View>
      <Pressable
        style={style.right}
        android_ripple={{color: '#ccc', borderless: true}}
        onPress={() => DataStore.updateFavorites(item)}>
        {index !== -1 ? (
          <Icon name={'star'} style={style.active_icon} size={20} />
        ) : (
          <Icon name={'star-o'} style={style.icon} size={20} />
        )}
      </Pressable>
    </Pressable>
    </>
  );
};

export default inject(
  'DataStore',
  'PlayerStore',
  'ThemeStore'
)(observer(RadioList));
