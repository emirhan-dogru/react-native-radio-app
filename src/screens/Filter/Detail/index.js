import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../../config/Db';
import {convertFirstLetterToUpperCase} from '../../../helpers';
import LinearGradient from 'react-native-linear-gradient';
import RadioList from '../../../components/radioList';
import {useFocusEffect} from '@react-navigation/native';
import RewardAds from '../../../components/shared/RewardAds';
import {BannerAd, BannerAdSize} from 'react-native-google-mobile-ads';

const reward_id = 'ca-app-pub-7806664132415144/8419382279';

const Index = ({route, ThemeStore, navigation, DataStore, AdStore}) => {
  const [chanells, setChanells] = useState([]);
  const {id, title, country, color} = route.params;
  const theme = ThemeStore.currentMode;
  const premium = DataStore.premium;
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
    // Db.ref('/chanells/' + id).on('value', snapshot => {
    //   var chanell = [];
    //   snapshot.forEach(item => {
    //     chanell.push({...item.val(), id: item.key});
    //   });
    //   setChanells(chanell);
    // });

    Db.ref('/chanells/' + id)
      .once('value')
      .then(snapshot => {
        var chanell = [];
        snapshot.forEach(item => {
          chanell.push({...item.val(), id: item.key});
        });
        setChanells(chanell);
      })
      .then(() => {
        setLoading(false);
      });
  }, []);

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },
    container: {
      paddingHorizontal: 10,
    },
    search_icon: {
      padding: 5,
    },
    header: {
      paddingVertical: 15,
      paddingHorizontal: 5,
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
      color: theme === 'light' ? '#111b21' : '#d1d7db',
      fontWeight: '900',
    },
    section: {
      marginTop: 30,
      marginBottom: 20,
    },
    loadingContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  const renderChanell = ({item}) => {
    return <RadioList item={item} />;
    // <TouchableOpacity style={style.section_item}>
    //   <View style={style.left}>
    //     <View>
    //       <Image
    //         style={style.content_image}
    //         source={{
    //           uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
    //         }}
    //       />
    //     </View>
    //     <View style={style.description_area}>
    //       <Text style={style.description_title}>{item.title}</Text>
    //       <Text style={style.description_subtitle}>
    //         {' '}
    //         {convertFirstLetterToUpperCase(title)} ⋅ {country.toUpperCase()}
    //       </Text>
    //     </View>
    //   </View>
    //   <View style={style.right}>
    //     <Icon name="heart-o" color={'#6b6d6a'} size={20} />
    //   </View>
    // </TouchableOpacity>
  };

  return (
    <View style={style.content}>
      {loading ? (
        <View style={style.loadingContent}>
          <ActivityIndicator size={50} color={'#FF8F00'} />
        </View>
      ) : (
        <>
          <View style={[style.header, {backgroundColor: color}]}>
            <View style={style.header_top}>
              <Pressable
                style={style.right}
                android_ripple={{color: '#ccc', borderless: true}}
                onPress={() => navigation.goBack()}>
                <Icon
                  name="arrow-left"
                  color={'#fff'}
                  style={style.search_icon}
                  size={20}
                />
              </Pressable>
              {/* <Icon
                name="share-alt"
                color={'#fff'}
                style={style.search_icon}
                size={20}
              /> */}
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={[color, theme === 'light' ? '#f0f2f5' : '#222E35']}>
              <View
                style={[
                  style.header_content,
                  {backgroundColor: 'transparent'},
                ]}>
                <Text style={style.header_title}>
                  {convertFirstLetterToUpperCase(title)}
                </Text>
              </View>
            </LinearGradient>
            <View style={style.container}>
              <View>
                <View style={style.section}>
                  <View style={style.section_content}>
                    <FlatList data={chanells} renderItem={renderChanell} />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          {!premium && (
            <BannerAd
              size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
              unitId="ca-app-pub-7806664132415144/4867150079"
              onAdLoaded={() => {
                console.log('Advert loaded');
              }}
              onAdFailedToLoad={error => {
                console.error('Advert failed to load: ', error);
              }}
            />
          )}
        </>
      )}
    </View>
  );
};

export default inject(
  'PlayerStore',
  'ThemeStore',
  'DataStore',
  'AdStore',
)(observer(Index));
