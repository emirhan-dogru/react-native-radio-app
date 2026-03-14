import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  Pressable,
  StatusBar,
  BackHandler,
} from 'react-native';
import AllSationHeader from '../components/Local/AllStationHeader';
import CustomHeader from '../components/Local/Header';
import { country } from '../helper/Country';
import SmallBannerAds from '../components/Ads/SmallBannerAds';
import { observer, inject } from 'mobx-react';
import { PlayerStore } from '../store/Player';
import axios from 'axios';
import RadioList from '../components/shared/RadioList';
import { Color } from '../GlobalStyles';
import Adverts from "../middleware/Adverts";
import { useTranslation } from "react-i18next";
import ConnectionModal from '../components/shared/ConnectionModal';
import { fetchInitialData } from '../helper/helper';
import { getPaginatedData, loadMoreData } from '../helper/Pagination';
import { useFocusEffect } from '@react-navigation/core';
import { FIREBASE_KEY } from '../env';
import { PremiumStore } from '../store/Premium';

const ITEMS_PER_PAGE = 30;


const Local = ({ navigation, ThemeStore }) => {
  const theme = ThemeStore.currentMode;
  const BanneradsId = "ca-app-pub-7806664132415144/3035083569"
  const [countryData, setCountry] = useState([]);
  const [cacheChanells, setCacheChanells] = useState([]);
  const [chanells, setChanells] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [chanellsPageShow, setChanellsPage] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [countryName, setCountryName] = useState("");
      const premium = PremiumStore.premium;
      const { t } = useTranslation();

  useEffect(() => {
    const unsubscribeFocus = navigation.addListener('focus', () => {
      PlayerStore.showBar();
      Adverts("ca-app-pub-7806664132415144/2672121482");
    });

    const unsubscribeBlur = navigation.addListener('blur', () => {
      refreshPage();
    });

    return () => {
      // Temizlik fonksiyonu: component unmount edildiğinde listener'ları kaldır
      unsubscribeFocus();
      unsubscribeBlur();
    };
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      const onTabPress = () => {
        refreshPage();
      };

      // Tab'a tıklama olayını dinleyen listener'ı ekleyin
      const unsubscribe = navigation.addListener('tabPress', onTabPress);

      // Component unmounted olduğunda listener'ı kaldırın
      return unsubscribe;
    }, [])
  );

  useEffect(() => {
    const data = Object.keys(country).map(key => country[key]);
    setCountry(data);
    setLoading(false);
  }, []);

  const fetchData = async (data , defaultCurrentPage) => {
    let page = currentPage;
    if (defaultCurrentPage) {
      page = defaultCurrentPage
    }
    await fetchInitialData(data, page, setChanells, setLoading, getPaginatedData, ITEMS_PER_PAGE);
  };



  //datayı güncelle
  const handleLoadMoreData = () => {
    loadMoreData(currentPage, setCurrentPage, setChanells, getPaginatedData, cacheChanells);
  };

    useEffect(() => {
      fetchSearchData();
    }, [searchText]);

      const fetchSearchData = async () => {
        setLoading(true);
      
        if (searchText.length > 0) {
          let filteredData = cacheChanells
          .filter(channel =>
            channel.radio_name.toLowerCase().includes(searchText.toLowerCase())
          )
          .sort((a, b) => a.radio_name.localeCompare(b.radio_name));
    
        setChanells(filteredData);
        } else {
          setCurrentPage(1)
          await fetchInitialData(cacheChanells, 1, setChanells, setLoading, getPaginatedData, ITEMS_PER_PAGE);
        }
      
        setLoading(false);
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
    },
    left: {
      flex: 1,
      flexDirection: 'row',
    },
    content_image: {
      height: 50,
      width: 50,
      borderRadius: 10,
      resizeMode: 'contain',
    },
    description_area: {
      marginLeft: 15,
      justifyContent: 'center',
    },
    description_title: {
      fontFamily: 'Roboto-Bold',
      color: theme === 'light' ? '#3b4a54' : '#fff',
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

  const chanceCountry = async (id , name) => {
    setLoading(true)
    Adverts("ca-app-pub-7806664132415144/2672121482");
    setCurrentPage(1)
    const response = await axios.get(`${FIREBASE_KEY}/category/${id}/stations.json`);
    const data = Object.values(response.data);
    setCacheChanells(data);
    setChanellsPage(true);
    setCountryName(name);
    
    fetchData(data , 1).then(() => {
      if (premium) {
        setLoading(false);
      }
      else {
        navigation.navigate('Buy');
        refreshPage();
      }
     
    })
    
  }

      useEffect(() => {
        const backAction = () => {
          if (chanellsPageShow) {
           refreshPage()
            return true;
          }
          return false;
        };
    
        const backHandler = BackHandler.addEventListener(
          "hardwareBackPress",
          backAction
        );
    
        return () => backHandler.remove();
      }, [chanellsPageShow]);




  const renderCountry = ({ item, index }) => {

    const styles = StyleSheet.create({
      section_item: {
        flexDirection: 'row',
        paddingVertical: 15,
        paddingHorizontal: 15,
        marginBottom: (index === countryData.length - 1 && PlayerStore.player !== null) && 80,
      },
    })

    const advertComponent = () => {
      if (index === 4) {
        return <SmallBannerAds unitId={BanneradsId} />
      }
      return null;
    };

    return (
      <>
        {advertComponent()}
        <Pressable
          style={styles.section_item}
          android_ripple={{ color: '#ccc' }}
          onPress={() => chanceCountry(item.country_id , item.country_name)}>
          <View style={style.left}>
            <View>
              <Image
                style={style.content_image}
                source={{
                  uri: item.country_flag,
                }}
              />
            </View>
            <View style={style.description_area}>
              <Text style={style.description_title}>{item.country_name}</Text>
              <Text style={style.description_subtitle}>
              {t("Local.radio_available", { count: Number(item.total_radios) || 0 })}
              </Text>
            </View>
          </View>
        </Pressable>
      </>
    )
  };

  const renderChanells = ({ item, index }) => {
    return <RadioList item={item} index={index} length={chanells.length} />;
  };

  const goBack = () => {
    navigation.goBack()
  };

  const refreshPage = () => {
    setLoading(true)
    Adverts("ca-app-pub-7806664132415144/2672121482");
    setChanellsPage(false)
    setChanells([])
    setCacheChanells([])
    setTimeout(() => {
      setLoading(false)
    }, 500);

  }

  return (
    <>
      <StatusBar
        backgroundColor={theme === 'light' ? Color.statusBarPrimaryColor : '#222E35'}
        barStyle={'light-content'}
      />
      {
        !chanellsPageShow ? (
          <CustomHeader goBack={() => goBack()} />
        ) : (
          <AllSationHeader refreshChanells={() => refreshPage()} setSearchText={setSearchText} title={countryName} />
        )
      }
      {loading ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={Color.googleİndicatorColor} />
        </View>
      ) : (
        <>

          <View style={style.content}>
            <View style={style.container}>
              <View>
                {
                  !chanellsPageShow ? (
                    <View style={style.section}>
                      <View style={style.section_content}>
                        <FlatList keyExtractor={(item, index) => index.toString()} showsVerticalScrollIndicator={false} data={countryData} renderItem={renderCountry} />
                      </View>
                    </View>
                  ) : (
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
                        />
                      </View>
                    </View>
                  )
                }
              </View>
            </View>
          </View>
        </>
      )}
      <ConnectionModal />
    </>
  );
};

export default inject(
  'ThemeStore',
)(observer(Local));
