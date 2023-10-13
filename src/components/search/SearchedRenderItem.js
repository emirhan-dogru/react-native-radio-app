import React, {useEffect, useState} from 'react';
import {View, StyleSheet, TouchableOpacity, Image, Text} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const searchedRenderItem = ({PlayerStore, item, ThemeStore}) => {
  const theme = ThemeStore.currentMode;
  const {i18n} = useTranslation();
  const [categories, setCategories] = useState([]);
  const [favoriteChanells, setFavoriteChanells] = useState([]);
  const [recentSearches, setrecentSearches] = useState([]);
  useEffect(() => {
    Db.ref('/categories').on('value', snapshot => {
      var category = [];

      snapshot.forEach(c_item => {
        category.push({...c_item.val(), id: c_item.key});
      });

      setCategories(category);
    });
    getFavoriteStorage();
    getRecentSearchesStorage();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      console.log('Ekran odaklandı');
      getFavoriteStorage();
    }, []),
  );

  const style = StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      marginBottom: 10,
    },
    left: {
      flex: 1,
      flexDirection: 'row',
    },
    content_image: {
      height: 45,
      width: 45,
      borderRadius: 200,
    },
    description_area: {
      marginLeft: 10,
      justifyContent: 'center',
    },
    description_title: {
      color: theme === 'light' ? '#111b21' : '#e9edef',
      fontSize: 17,
      fontWeight: '700',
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
  });

  const getFavoriteStorage = async () => {
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    setFavoriteChanells(favoriteChanell);
  };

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

  const likeOrDislike = async item => {
    console.log(item);
    const index = favoriteChanells.findIndex(channel => channel.id === item.id);
    let updatedFavorites = [];
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    const favorites = favoriteChanell;
    if (index !== -1) {
      updatedFavorites = [...favorites];
      updatedFavorites.splice(index, 1);
    } else {
      updatedFavorites = [...favorites, item];
    }

    saveFavoriteStorage(updatedFavorites);
    setFavoriteChanells(updatedFavorites);
  };

  const saveFavoriteStorage = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('favorite-chanell', jsonValue);
    } catch (e) {
      // saving error
      console.log(e.message);
    }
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

  const index = favoriteChanells.findIndex(channel => channel.id === item.id);

  return (
    <TouchableOpacity
      style={style.section_item}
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
      <TouchableOpacity style={style.right} onPress={() => likeOrDislike(data)}>
        <Icon
          name={index !== -1 ? 'heart' : 'heart-o'}
          style={style.icon}
          size={20}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
)(observer(searchedRenderItem));
