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
import Db from '../../config/Db';
import RadioList from '../../components/radioList';
import {useFocusEffect} from '@react-navigation/native';
import RewardAds from '../../components/shared/RewardAds';
import {BannerAd, BannerAdSize} from 'react-native-google-mobile-ads';
import UpdateModal from '../../components/shared/updateModal';
import CategoryBar from '../../components/shared/CategoryBar';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import StarterAds from '../../components/shared/InterstitialAds';
import axios from 'axios';

const reward_id = 'ca-app-pub-7806664132415144/8787009941';

const Home = ({ThemeStore, navigation, DataStore, AdStore}) => {
  const theme = ThemeStore.currentMode;
  const premium = DataStore.premium;
  const [chanells, setChanells] = useState([]);
  const [category, setCategory] = useState([
    'pop',
    'rock',
    'haber',
    'sex',
    'sex1',
    'sex2',
    'pop',
    'rock',
    'haber',
    'sex',
    'sex1',
    'sex2',
  ]);
  const [loading, setLoading] = useState(true);
  const [newVersion, setNewVersion] = useState(false);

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
    const country = DataStore.country; // Arzu edilen ülke değeri
    const limit = 500;

    axios
      .get(
        `https://testapi.tracya.com.tr/radiofm/?homepage_chanells=true&country=${country}&limit=${limit}`,
      )
      .then(response => {
        const data = Object.values(response.data);
        setChanells(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Hata : ', error);
      });

    Db.ref('/homepage_categories')
      .once('value')
      .then(snapshot => {
        var category = [];
        snapshot.forEach(item => {
          category.push({...item.val(), id: item.key});
        });

        setCategory(category);
      });

    if (DataStore.newVersion) {
      setNewVersion(true);
    }
    StartAds('ca-app-pub-7806664132415144/3199016628');
  }, []);

  const StartAds = reward_id => {
    // Örneğin 1 ile 100 arasında bir rastgele tamsayı almak için:
    const min = 0;
    const max = 1;
    const random = Math.floor(Math.random() * (max - min + 1)) + min;

    if (random === 0 && !premium) {
      StarterAds(reward_id);
    }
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
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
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
  });

  const renderChanells = ({item}) => {
    return <RadioList item={item} />;
  };

  const categoryChanells = ({item}) => {
    return <CategoryBar item={item} />;
  };

  return (
    <>
      {loading ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={'#FF8F00'} />
        </View>
      ) : (
        <View style={style.content}>
          <View style={style.category_content}>
            <ScrollView
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <TouchableOpacity
                style={style.category_content_first}
                onPress={() => navigation.navigate('FilterIndex')}>
                <MCIcon
                  name="lightning-bolt"
                  style={style.category_content_first_icon}
                />
              </TouchableOpacity>
              <FlatList
                data={category}
                renderItem={categoryChanells}
                numColumns={100}
              />
            </ScrollView>
          </View>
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
      )}
      <UpdateModal
        isOpen={newVersion}
        closeModal={() => setVisiablePrivacyModal(false)}
      />
    </>
  );
};

export default inject(
  'AdStore',
  'DataStore',
  'PlayerStore',
  'ThemeStore',
)(observer(Home));
