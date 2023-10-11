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
} from 'react-native';
import {observer, inject} from 'mobx-react';
import SearchBox from '../../components/FilterSearchBox';
import {convertFirstLetterToUpperCase} from '../../helpers';
import {useTranslation} from 'react-i18next';
import Db from '../../config/Db';
import {useFocusEffect} from '@react-navigation/native';
import RewardAds from '../../components/shared/RewardAds';

const reward_id = 'ca-app-pub-7806664132415144/2937338345';

const Index = ({ConfigStore, PlayerStore, navigation, ThemeStore, AdStore}) => {
  const theme = ThemeStore.currentMode;
  const {t, i18n} = useTranslation();
  const [data, setData] = useState([]);
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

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
    Db.ref('/categories')
      .once('value')
      .then(snapshot => {
        var data = [];
        snapshot.forEach(item => {
          data.push({...item.val(), id: item.key});
        });

        setCategory(data);
      })
      .then(() => {
        ConfigStore.filterLoadingComplated();
        setLoading(false);
      });
  }, []);

  const openStream = item => {
    PlayerStore.savePlayer(item.name, item.url);
  };

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },
    container: {
      paddingHorizontal: 10,
    },

    section: {
      paddingVertical: 20,
    },
    section_header: {
      paddingBottom: 20,
      paddingHorizontal: 5,
    },
    section_title: {
      color: theme === 'light' ? '#111b21' : '#d1d7db',
      fontSize: 20,
      fontWeight: '900',
    },

    section_content: {
      flexDirection: 'row',
      marginBottom: 10,
    },
    section_content_item: {
      paddingHorizontal: 5,
      flex: 1,
      width: '100%',
      paddingVertical: 5,
    },
    category_btn: {
      borderRadius: 5,
      height: 70,
    },
    category_content: {
      flexDirection: 'row',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },

    section_content_info: {
      paddingVertical: 10,
    },
    section_content_item_title: {
      color: '#fff',
      fontWeight: '900',
      fontSize: 21,
    },

    section_content_item_description: {
      color: '#6a6a6a',
      fontWeight: '700',
      fontSize: 13,
    },

    recommend_you_section_content_image: {
      borderRadius: 20,
    },
    section_content_item_category_title: {
      color: '#1FDF64',
      paddingBottom: 3,
      fontWeight: '500',
      fontSize: 11,
    },
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  const categoryRenderItem = ({item}) => {
    return (
      <>
        {loading ? (
          <View style={style.loadingContent}>
            <ActivityIndicator size={50} color={'#FF8F00'} />
          </View>
        ) : (
          <View style={style.section_content_item}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('FilterDetail', {
                  ...item,
                  title: item.title[i18n.language],
                })
              }
              style={[style.category_btn, {backgroundColor: item.color}]}>
              <View style={style.category_content}>
                <Text style={style.section_content_item_title}>
                  {convertFirstLetterToUpperCase(item.title[i18n.language])}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </>
    );
  };

  return (
    <View style={style.content}>
      <View style={style.container}>
        <SearchBox />

        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View style={style.section}>
            <View style={style.section_header}>
              <Text style={style.section_title}>
                {t('filter.categoryLabel')}
              </Text>
            </View>

            <FlatList
              data={category}
              renderItem={categoryRenderItem}
              numColumns={2}
            />
            {/* <View style={style.section_content}>
              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'red'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      asd Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'red'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      asd Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={style.section_content_item}>
                <TouchableOpacity
                  style={[style.category_btn, {backgroundColor: 'red'}]}>
                  <View style={style.category_content}>
                    <Text style={style.section_content_item_title}>
                      asd Pop
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View> */}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default inject(
  'AdStore',
  'ConfigStore',
  'PlayerStore',
  'ThemeStore',
)(observer(Index));
