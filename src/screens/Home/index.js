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
import StarterAds from '../../components/shared/InterstitialAds';

const reward_id = 'ca-app-pub-7806664132415144/8787009941';

const Home = ({ThemeStore, DataStore, AdStore}) => {
  const theme = ThemeStore.currentMode;
  const premium = DataStore.premium;
  const [chanells, setChanells] = useState([]);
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
    Db.ref('/chanells')
      .once('value')
      .then(snapshot => {
        var chanell = [];
        snapshot.forEach(items => {
          items.forEach(item => {
            chanell.push({...item.val(), id: item.key});
          });
        });

        // Alfabetik sıralama yapın
        chanell.sort((a, b) => {
          const nameA = a.title.toLowerCase(); // Varsayılan olarak küçük harfe çevirin
          const nameB = b.title.toLowerCase(); // Varsayılan olarak küçük harfe çevirin

          if (nameA < nameB) {
            return -1;
          }
          if (nameA > nameB) {
            return 1;
          }
          return 0;
        });

        setChanells(chanell);
      })
      .then(() => {
        setLoading(false);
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
  });

  const renderChanells = ({item}) => {
    return <RadioList item={item} />;
  };

  return (
    <>
      {loading ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={'#FF8F00'} />
        </View>
      ) : (
        <View style={style.content}>
          {!premium && (
            <BannerAd
              size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
              unitId="ca-app-pub-7806664132415144/7967121981"
              onAdLoaded={() => {
                console.log('Advert loaded');
              }}
              onAdFailedToLoad={error => {
                console.error('Advert failed to load: ', error);
              }}
            />
          )}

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
