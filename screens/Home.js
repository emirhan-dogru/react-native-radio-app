import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import RadioList from '../components/shared/RadioList';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../components/shared/Header';
import { DataStore } from '../store/Data';
import { Color } from '../GlobalStyles';
import { observer, inject } from 'mobx-react';
import Adverts from "../middleware/Adverts";
import { getPaginatedData, loadMoreData } from '../helper/Pagination';
import ConnectionModal from '../components/shared/ConnectionModal';
import { fetch } from '@react-native-community/netinfo';
import { useNavigation } from '@react-navigation/native';
import { fetchInitialData} from '../helper/helper';
import BootSplash from "react-native-bootsplash";

const ITEMS_PER_PAGE = 30;

const Home = ({PlayerStore, ThemeStore }) => {
  const theme = ThemeStore.currentMode;
  const [chanells, setChanells] = useState([]);
  const [loading, setLoading] = useState(true);
  const [FooterLoading, setFooterLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      
      PlayerStore.showBar();
      if (DataStore.refreshhomepageChanells) {
        DataStore.refreshhomepageChanells = false;

        setLoading(true)
        setTimeout(() => {
           fetchData();
        }, 500);
      }
      else {
        Adverts("ca-app-pub-7806664132415144/5296416837");
      }

      return () => {
      };
    }, []),
  );

  useEffect(() => {
    const init = async () => {
      fetch().then(state => {
        if (!state.isConnected) {
          navigation.navigate('Connection');
        } else {
          fetchData();
        }
      });
    };

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
    });
   
  }, []);

  const fetchData = async () => {
    await fetchInitialData(DataStore.homepageChanells, currentPage, setChanells, setLoading, getPaginatedData, ITEMS_PER_PAGE);
    Adverts("ca-app-pub-7806664132415144/5296416837" , 100);
  };



  //datayı güncelle
  const handleLoadMoreData = () => {
    loadMoreData(currentPage, setCurrentPage, setChanells, getPaginatedData, DataStore.homepageChanells);
    console.log('yeni data')
  };

 


  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },

    section: {
      //marginTop: 10,
    },
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
    },
    category_content: {
      paddingVertical: 15,
    },

    category_content_first: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      backgroundColor: '#E5E5E5',
      marginLeft: 15,
      marginRight: 7,
      borderRadius: 5,
    },
    category_content_first_icon: {
      fontSize: 20,
      color: '#000',
    },
    section_content: {
    }
  });

  const FooterComponent = () => {
    if (FooterLoading) {
      return (
        <ActivityIndicator size="large" color={Color.indicatorColor} />
      );
    } else {
      return null;
    }
  };

  const renderChanells = ({ item, index }) => {
    return <RadioList item={item} index={index} length={chanells.length} />;
  };

  return (
    <>
      <StatusBar
        backgroundColor={theme === 'light' ? Color.primaryColor : '#222E35'}
        barStyle={'light-content'}
      />
      <Header />
      {loading ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={Color.googleİndicatorColor} />
        </View>
      ) : (
        <View style={style.content}>
          <View style={style.container}>
            <View>
              <View style={style.section}>
                <View style={style.section_content}>
                  <FlatList
                    keyExtractor={(item, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    data={chanells}
                    renderItem={renderChanells}
                    onEndReached={handleLoadMoreData}
                    onEndReachedThreshold={0.5}
                    initialNumToRender={30}
                    ListFooterComponent={FooterComponent}
                  />
                </View>
              </View>
            </View>
          </View>
          <ConnectionModal />
        </View>
      )}
    </>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
)(observer(Home));
