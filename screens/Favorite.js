import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useFocusEffect } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Header from '../components/shared/Header';
import RadioList from '../components/shared/RadioList';
import { observer, inject } from 'mobx-react';
import Adverts from "../middleware/Adverts"
import { PlayerStore } from '../store/Player';
import { Color } from '../GlobalStyles';
import ConnectionModal from '../components/shared/ConnectionModal';
import { getPaginatedData } from '../helper/Pagination';
import { fetchInitialData} from '../helper/helper';

const ITEMS_PER_PAGE = 30;

const Favorite = ({ DataStore, ThemeStore }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState([]);
  const [currentPage, setCurrentPage] = useState([]);
  const { t, i18n } = useTranslation();
  const theme = ThemeStore.currentMode

  useFocusEffect(
    React.useCallback(() => {
      Adverts("ca-app-pub-7806664132415144/1742183197");
      PlayerStore.showBar();
      fetchData();
      return () => {



      };
    }, []),
  );

  const fetchData = async () => {
    await fetchInitialData(DataStore.favoriteChanells, currentPage, setCategories, setLoading, getPaginatedData, ITEMS_PER_PAGE , false);
  };

  

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },

    section: {
     // marginTop: 10,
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



  const renderChanells = ({ item, index }) => {
    return <RadioList item={item} index={index} length={categories.length} />;
  };

  return (
    <>
     <StatusBar
        backgroundColor={theme === 'light' ? Color.primaryColor : '#222E35'}
        barStyle={'light-content'}
      />
      <Header />
      <View style={style.content}>
        {DataStore.favoriteChanells.length > 0 ? (
          <View style={style.container}>
            <View>
              <View style={style.section}>
                <View style={style.section_content}>
                  <FlatList
                    keyExtractor={(item, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    data={categories}
                    renderItem={renderChanells}
                  />
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={style.notFavoriteContent}>
            <Icon
              name="star-o"
              size={40}
              style={[style.notFavoriteIcon, { marginBottom: 10 }]}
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
      <ConnectionModal />
    </>
  );
};

export default inject(
  'DataStore',
  'ThemeStore',
)(observer(Favorite));