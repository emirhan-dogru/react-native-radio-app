import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Db from '../../config/Db';
import Icon from 'react-native-vector-icons/FontAwesome';
import {convertFirstLetterToUpperCase} from '../../helpers';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import RewardAds from '../../components/shared/RewardAds';
import Header from '../../components/shared/Header';

const reward_id = 'ca-app-pub-7806664132415144/6138216758';

const Index = ({DataStore, PlayerStore, ThemeStore, AdStore}) => {
  const [categories, setCategories] = useState([]);
  const premium = DataStore.premium;
  const {t, i18n} = useTranslation();
  const theme = ThemeStore.currentMode;

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        AdStore.decrementCounter();
        if (AdStore.adCounter < 1 && !premium) {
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
    });
  }, []);

  const openStream = item => {
    // console.log(item);
    PlayerStore.savePlayer({item});
  };

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },

    section: {
      marginTop: 10,
      marginBottom: 80,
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
    notFavoriteContent: {
      justifyContent: 'center',
      alignItems: 'center',
      height: '88%',
    },
    notFavoriteTitle: {
      fontFamily: 'Lato-Black',
      color: theme === 'light' ? '#41525d' : '#d1d7db',
      fontSize: 19,
      marginBottom: 10,
      fontWeight: 'bold',
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    notFavoriteSubtitle: {
      fontFamily: 'Lato-Regular',
      color: theme === 'light' ? '#667781' : '#8696a0',
      fontSize: 13,
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    notFavoriteIcon: {
      color: theme === 'light' ? '#41525d' : '#d1d7db',
    },
  });

  console.log(PlayerStore?.player?.id);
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

    const index = DataStore.favorite.findIndex(
      channel => channel.id === item.id,
    );

    const styles = StyleSheet.create({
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
    });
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
            <Text style={styles.description_title}>{item.title}</Text>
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

  return (
    <>
      <Header />
      <View style={style.content}>
        {DataStore.getFavorite().length > 0 ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}>
            <View style={style.container}>
              <View>
                <View style={style.section}>
                  <View style={style.section_content}>
                    <FlatList
                      data={DataStore.getFavorite()}
                      renderItem={renderChanells}
                    />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        ) : (
          <View style={style.notFavoriteContent}>
            <Icon
              name="star-o"
              size={40}
              style={[style.notFavoriteIcon, {marginBottom: 10}]}
            />
            <Text style={style.notFavoriteTitle}>
              {t('favorite.notFoundTitle')}
            </Text>
            <Text style={style.notFavoriteSubtitle}>
              {t('favorite.notFoundDescription')}
            </Text>
          </View>
        )}
      </View>
    </>
  );
};

export default inject(
  'AdStore',
  'DataStore',
  'PlayerStore',
  'ThemeStore',
)(observer(Index));
