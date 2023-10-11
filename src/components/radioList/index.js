import React, {useEffect, useState} from 'react';
import {View, StyleSheet, TouchableOpacity, Image, Text} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const Index = ({item, PlayerStore, ThemeStore}) => {
  const theme = ThemeStore.currentMode;
  const [categories, setCategories] = useState([]);
  const [favoriteChanells, setFavoriteChanells] = useState([]);
  const {i18n} = useTranslation();

  const style = StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      marginBottom: 20,
      paddingHorizontal: 10,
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
      marginLeft: 15,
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
      paddingRight: 5,
    },
    icon: {
      color: theme === 'light' ? '#3b4a54' : '#8696a0',
    },
  });

  useEffect(() => {
    Db.ref('/categories').on('value', snapshot => {
      var category = [];

      snapshot.forEach(c_item => {
        category.push({...c_item.val(), id: c_item.key});
      });

      setCategories(category);
    });
    getFavoriteStorage();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      // Ekran odaklandığında çalışacak kodları buraya ekleyin
      //  console.log('Ekran odaklandı');
      getFavoriteStorage();

      // Ekranın odaklanma olayını dinlemek istediğiniz kodu buraya ekleyebilirsiniz.

      return () => {
        // Bu bileşen ekran üzerinden kaybolduğunda çalışacak kodları buraya ekleyin
        //     console.log('Ekran kayboldu');
        // Ekranın kaybolma olayını dinlemek istediğiniz kodu buraya ekleyebilirsiniz.
      };
    }, []),
  );

  const getFavoriteStorage = async () => {
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    setFavoriteChanells(favoriteChanell);
  };

  const openStream = item => {
    // console.log(item);
    PlayerStore.savePlayer({item});
  };

  const likeOrDislike = item => {
    const index = favoriteChanells.findIndex(channel => channel.id === item.id);

    if (index !== -1) {
      const updatedFavorites = [...favoriteChanells];
      updatedFavorites.splice(index, 1);
      setFavoriteChanells(updatedFavorites);
      saveFavoriteStorage(updatedFavorites);
    } else {
      const updatedFavorites = [...favoriteChanells, item];
      setFavoriteChanells(updatedFavorites);
      saveFavoriteStorage(updatedFavorites);
    }
  };

  const saveFavoriteStorage = async value => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('favorite-chanell', jsonValue);
    } catch (e) {
      // saving error
      // console.log(e.message);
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
  // console.log(data);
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
            <Text>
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

export default inject('PlayerStore', 'ThemeStore')(observer(Index));
