import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Db from '../../config/Db';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';
import {convertFirstLetterToUpperCase} from '../../helpers';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import RewardAds from '../../components/shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/6138216758';

const Index = ({ConfigStore, PlayerStore, ThemeStore, AdStore}) => {
  const [chanells, setChanells] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favoriteChanells, setFavoriteChanells] = useState([]);
  const {t, i18n} = useTranslation();
  const theme = ThemeStore.currentMode;

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        AdStore.decrementCounter();
        if (AdStore.adCounter < 1) {
          RewardAds(reward_id);
          AdStore.resetCounter();
        }
      };
    }, []),
  );

  useEffect(() => {
    Db.ref('/categories').on('value', snapshot => {
      var category = [];

      snapshot.forEach(c_item => {
        category.push({...c_item.val(), id: c_item.key});
      });

      setCategories(category);
      ConfigStore.favoriteLoadingComplated();
    });
    getFavoriteStorage();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      getFavoriteStorage();
    }, []),
  );

  const getFavoriteStorage = async () => {
    const value = await AsyncStorage.getItem('favorite-chanell');

    const favoriteChanell = JSON.parse(value) || [];
    setFavoriteChanells(favoriteChanell);
    setChanells(favoriteChanell);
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
      setChanells(updatedFavorites);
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
      console.log(e.message);
    }
  };

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },

    section: {
      marginTop: 10,
    },
    section_header: {
      paddingBottom: 20,
      paddingHorizontal: 5,
    },
    section_title: {
      color: '#fff',
      fontSize: 20,
      fontWeight: '900',
    },

    section_content: {},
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
    notFavoriteContent: {
      justifyContent: 'center',
      alignItems: 'center',
      height: '88%',
    },
    notFavoriteTitle: {
      color: theme === 'light' ? '#41525d' : '#d1d7db',
      fontSize: 19,
      marginBottom: 10,
      fontWeight: 'bold',
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    notFavoriteSubtitle: {
      color: theme === 'light' ? '#667781' : '#8696a0',
      fontSize: 13,
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    notFavoriteIcon: {
      color: theme === 'light' ? '#41525d' : '#d1d7db',
    },
  });

  const renderChanells = ({item}) => {
    let categoryData = {
      categoryName: '',
      country: '',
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
        <TouchableOpacity
          style={style.right}
          onPress={() => likeOrDislike(data)}>
          <Icon
            name={index !== -1 ? 'heart' : 'heart-o'}
            style={style.icon}
            size={20}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={style.content}>
      {chanells.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View style={style.container}>
            <View>
              <View style={style.section}>
                <View style={style.section_content}>
                  <FlatList data={chanells} renderItem={renderChanells} />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={style.notFavoriteContent}>
          <Icon name="heart-o" size={30} style={style.notFavoriteIcon} />
          <Text style={style.notFavoriteTitle}>
            {t('favorite.notFoundTitle')}
          </Text>
          <Text style={style.notFavoriteSubtitle}>
            {t('favorite.notFoundDescription')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default inject(
  'AdStore',
  'ConfigStore',
  'PlayerStore',
  'ThemeStore',
)(observer(Index));
