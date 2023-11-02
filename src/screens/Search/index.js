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
  ActivityIndicator,
  Pressable,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import SearchBar from '../../components/SearchBar';
import Icon from 'react-native-vector-icons/Ionicons';
import Db from '../../config/Db';
import SearchedRenderItem from '../../components/search/SearchedRenderItem';
import {convertFirstLetterToUpperCase} from '../../helpers';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';
import {useFocusEffect} from '@react-navigation/native';
import RewardAds from '../../components/shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/9166283898';

const Index = ({PlayerStore, ThemeStore, DataStore, AdStore}) => {
  const theme = ThemeStore.currentMode;
  const {t, i18n} = useTranslation();
  const premium = DataStore.premium;
  const [searchedData, setSearchedData] = useState([]);
  const [recentSearches, setrecentSearches] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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

    getRecentSearchesStorage();
  }, []);

  const getRecentSearchesStorage = async () => {
    const value = await AsyncStorage.getItem('recent-searches');

    const recentSearched = JSON.parse(value) || [];
    setrecentSearches(recentSearched);
    console.log(recentSearched);
  };

  const searchRadio = data => {
    const searchData = data.toLowerCase();
    Db.ref('/chanells')
      .once('value')
      .then(snapshot => {
        const result = [];
        snapshot.forEach(channelSnapshot => {
          channelSnapshot.forEach(item => {
            const channelData = item.val();
            const channelKey = item.key;
            if (
              channelData.title &&
              channelData.title.toLowerCase().includes(searchData)
            ) {
              result.push({...channelData, id: channelKey});
            }
          });
        });
        console.log('Arama Sonuçları:', result);
        setSearchedData(result);
      })
      .then(() => {
        setLoading(false);
      })
      .catch(error => {
        console.error('Sorgu hatası:', error);
      });
  };

  const inputData = data => {
    setSearchInput(data);

    if (data.length > 1) {
      searchRadio(data);
    } else {
      getRecentSearchesStorage();
    }
  };

  const searchedRenderItem = ({item}) => {
    return <SearchedRenderItem item={item} />;
  };

  const removeItem = item => {
    const index = recentSearches.findIndex(channel => channel.id === item.id);

    if (index !== -1) {
      const data = [...recentSearches];
      data.splice(index, 1);
      addRecentSearchesStorage(data);
      getRecentSearchesStorage();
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

  const openStream = item => {
    PlayerStore.savePlayer({item});

    const index = recentSearches.findIndex(channel => channel.id === item.id);

    if (index !== -1) {
      const data = [...recentSearches];
      data.splice(index, 1);
      const updatedSearchesData = [...data, item];
      addRecentSearchesStorage(updatedSearchesData);
    }
  };

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      //backgroundColor: '#CFD8DC',
      flex: 1,
    },
    container: {
      //
    },

    section: {
      marginTop: 30,
      marginBottom: 80,
    },
    section_header: {
      paddingBottom: 15,
      //paddingHorizontal: 5,
    },
    section_title: {
      fontFamily: 'Roboto-Black',
      color: theme === 'light' ? '#111b21' : '#d1d7db',
      fontSize: 20,
      fontWeight: '900',
      paddingHorizontal: 15,
    },

    section_content: {},
    section_item: {
      flexDirection: 'row',
      paddingVertical: 5,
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
      resizeMode: 'contain',
    },
    description_area: {
      marginLeft: 10,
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
    close_icon: {
      fontSize: 30,
      color: theme === 'light' ? '#3b4a54' : '#d1d7db',
    },

    notRecentContent: {
      justifyContent: 'center',
      alignItems: 'center',
      height: '88%',
    },
    notRecentTitle: {
      fontFamily: 'Lato-Black',
      color: theme === 'light' ? '#41525d' : '#d1d7db',
      fontSize: 19,
      marginBottom: 10,
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    notRecentSubtitle: {
      fontFamily: 'Lato-Regular',
      color: theme === 'light' ? '#667781' : '#8696a0',
      fontSize: 13,
      paddingHorizontal: 30,
      textAlign: 'center',
    },
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  console.log(PlayerStore?.player?.id);
  const recentSearchedRenderItem = ({item}) => {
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
          onPress={() => removeItem(data)}>
          <Icon name="close-outline" style={style.close_icon} />
        </Pressable>
      </Pressable>
    );
  };

  return (
    <View style={style.content}>
      <SearchBar inputData={inputData} />
      <View style={style.container}>
        {searchInput !== '' && searchedData.length == 0 ? (
          <View style={style.notRecentContent}>
            <Text style={style.notRecentTitle}>
              {t('search.notFoundTitle')} "{searchInput}"
            </Text>
            <Text style={style.notRecentSubtitle}>
              {t('search.notFoundDescription')}
            </Text>
          </View>
        ) : searchInput !== '' && searchedData.length > 0 ? (
          <>
            {loading ? (
              <View style={{height: '100%'}}>
                <View style={style.loadingContent}>
                  <ActivityIndicator size={50} color={'#FF8F00'} />
                </View>
              </View>
            ) : (
              <View>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}>
                  <View style={style.section}>
                    <View style={style.section_content}>
                      <FlatList
                        data={searchedData}
                        renderItem={searchedRenderItem}
                      />
                    </View>
                  </View>
                </ScrollView>
              </View>
            )}
          </>
        ) : recentSearches.length > 0 ? (
          <View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section}>
                <View style={style.section_header}>
                  <Text style={style.section_title}>
                    {t('search.RecentSearchesLabel')}
                  </Text>
                </View>

                <View style={style.section_content}>
                  <FlatList
                    data={recentSearches}
                    renderItem={recentSearchedRenderItem}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        ) : (
          <View style={style.notRecentContent}>
            <Text style={style.notRecentTitle}>
              {t('search.emptyContentTitle')}
            </Text>
            <Text style={style.notRecentSubtitle}>
              {t('search.emptyContentDescription')}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
  'DataStore',
  'AdStore',
)(observer(Index));
