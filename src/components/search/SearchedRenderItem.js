import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Image, Text, Pressable} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {useTranslation} from 'react-i18next';

const searchedRenderItem = ({PlayerStore, item, ThemeStore, DataStore}) => {
  const theme = ThemeStore.currentMode;
  const {i18n} = useTranslation();
  const [categories, setCategories] = useState([]);
  const [recentSearches, setrecentSearches] = useState([]);
  useEffect(() => {
    Db.ref('/categories').on('value', snapshot => {
      var category = [];

      snapshot.forEach(c_item => {
        category.push({...c_item.val(), id: c_item.key});
      });

      setCategories(category);
    });
    getRecentSearchesStorage();
  }, []);

  const style = StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      paddingVertical: 5,
      paddingHorizontal: 15,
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
      color:
        item.id === PlayerStore?.player?.id
          ? '#FF8F00'
          : theme === 'light'
          ? '#111b21'
          : '#e9edef',
      fontSize: 17,
    },
    description_subtitle: {
      color: theme === 'light' ? '#3b4a54' : '#8696a0',
      fontSize: 11,
      fontWeight: 'normal',
      marginTop: 2,
    },
    right: {
      justifyContent: 'center',
    },
    icon: {
      color: theme === 'light' ? '#3b4a54' : '#8696a0',
    },
    active_icon: {
      color: theme === 'light' ? '#FF8F00' : '#8696a0',
    },
  });

  const openStream = item => {
    PlayerStore.savePlayer({item});

    const index = recentSearches.findIndex(channel => channel.id === item.id);

    if (index !== -1) {
      const data = [...recentSearches];
      data.splice(index, 1);
      const updatedSearchesData = [...data, item];
      addRecentSearchesStorage(updatedSearchesData);
    } else {
      const updatedSearchesData = [...recentSearches, item];
      addRecentSearchesStorage(updatedSearchesData);
    }
  };

  const addRecentSearchesStorage = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('recent-searches', jsonValue);
    } catch (e) {
      // saving error
      console.log(e.message);
    }
  };

  const getRecentSearchesStorage = async () => {
    const value = await AsyncStorage.getItem('recent-searches');

    const recentSearched = JSON.parse(value) || [];
    console.log(recentSearched);
    setrecentSearches(recentSearched);
  };

  let categoryData = {
    categoryName: '',
    color: '',
  };
  {
    categories
      .filter(c => c.id === item.category_id)
      .map(
        c =>
          (categoryData = {
            categoryName: c.title[i18n.language],
            color: c.color,
          }),
      );
  }
  const data = {...item, ...categoryData};

  const index = DataStore.favorite.findIndex(channel => channel.id === item.id);

  return (
    <Pressable
      style={style.section_item}
      android_ripple={{color: '#ccc'}}
      onPress={() => openStream(data)}>
      <View style={style.left}>
        <View>
          <Image
            style={style.content_image}
            source={{
              uri: item.image,
            }}
          />
        </View>
        <View style={style.description_area}>
          <Text style={style.description_title}>{item.title}</Text>
          <Text style={style.description_subtitle}>
            <Text key={categoryData.id}>
              {convertFirstLetterToUpperCase(data.categoryName)} ⋅
              {data.country.toUpperCase()}
            </Text>
          </Text>
        </View>
      </View>
      <Pressable
        style={style.right}
        android_ripple={{color: '#ccc', borderless: true}}
        onPress={() => DataStore.likeOrDislike(data)}>
        {index !== -1 ? (
          <Icon name={'star'} style={style.active_icon} size={20} />
        ) : (
          <Icon name={'star-o'} style={style.icon} size={20} />
        )}
      </Pressable>
    </Pressable>
  );
};

export default inject(
  'DataStore',
  'PlayerStore',
  'ThemeStore',
)(observer(searchedRenderItem));
