import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Pressable, Image, Text} from 'react-native';
import {convertFirstLetterToUpperCase} from '../../helpers';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {useTranslation} from 'react-i18next';

const Index = ({item, PlayerStore, ThemeStore, DataStore}) => {
  const theme = ThemeStore.currentMode;
  const [categories, setCategories] = useState([]);
  const {i18n} = useTranslation();

  const style = StyleSheet.create({
    section_item: {
      flexDirection: 'row',
      paddingVertical: 10,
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
      marginLeft: 15,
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
    adsBanner: {
      paddingBottom: 25,
      paddingBottom: 25,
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
  }, []);

  // const getFavoriteStorage = async () => {
  //   const value = await AsyncStorage.getItem('favorite-chanell');

  //   const favoriteChanell = JSON.parse(value) || [];
  //   setFavoriteChanells(favoriteChanell);
  // };

  const openStream = item => {
    // console.log(item);
    PlayerStore.savePlayer({item});
  };

  // const likeOrDislike = async item => {
  //   console.log(item);
  //   const index = favoriteChanells.findIndex(channel => channel.id === item.id);
  //   let updatedFavorites = [];
  //   const value = await AsyncStorage.getItem('favorite-chanell');

  //   const favoriteChanell = JSON.parse(value) || [];
  //   const favorites = favoriteChanell;
  //   if (index !== -1) {
  //     updatedFavorites = [...favorites];
  //     updatedFavorites.splice(index, 1);
  //   } else {
  //     updatedFavorites = [...favorites, item];
  //   }

  //   saveFavoriteStorage(updatedFavorites);
  //   setFavoriteChanells(updatedFavorites);
  // };

  // const saveFavoriteStorage = async value => {
  //   try {
  //     const jsonValue = JSON.stringify(value);
  //     await AsyncStorage.setItem('favorite-chanell', jsonValue);
  //   } catch (e) {
  //     // saving error
  //     console.log(e.message);
  //   }
  // };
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
    <>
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
              <Text>
                {convertFirstLetterToUpperCase(data.categoryName)} ⋅
                {item.country.toUpperCase()}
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
    </>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
  'DataStore',
)(observer(Index));
