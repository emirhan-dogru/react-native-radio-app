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

const Index = props => {
  const [chanells, setChanells] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favoriteChanells, setFavoriteChanells] = useState([]);
  const {i18n} = useTranslation();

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
    props.PlayerStore.savePlayer({item});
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
            color={'#6b6d6a'}
            size={20}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={style.content}>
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
    </View>
  );
};

const style = StyleSheet.create({
  content: {
    backgroundColor: '#CFD8DC',
    flex: 1,
  },
  container: {
    // paddingHorizontal: 10,
  },
  header: {
    paddingVertical: 20,
    backgroundColor: 'purple',
    paddingHorizontal: 10,
  },
  header_top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  header_content: {
    paddingTop: 100,

    paddingHorizontal: 10,
    paddingBottom: 5,
  },
  header_title: {
    fontSize: 45,
    color: '#fff',
    fontWeight: '900',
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
    height: 50,
    width: 50,
    borderRadius: 200,
  },
  description_area: {
    marginLeft: 15,
    justifyContent: 'center',
  },
  description_title: {
    color: '#000',
    fontSize: 17,
    fontWeight: '700',
  },
  description_subtitle: {
    color: '#6b6d6a',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  right: {
    justifyContent: 'center',
    paddingRight: 5,
  },
});

export default inject('PlayerStore')(observer(Index));
