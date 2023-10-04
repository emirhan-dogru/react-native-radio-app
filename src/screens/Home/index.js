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

const Home = ({ThemeStore, ConfigStore}) => {
  const theme = ThemeStore.currentMode;

  const [chanells, setChanells] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Db.ref('/chanells').on('value', snapshot => {
    //   var chanell = [];
    //   snapshot.forEach(items => {
    //     items.forEach(item => {
    //       chanell.push({...item.val(), id: item.key});
    //     });
    //   });

    //   setChanells(chanell);
    //   ConfigStore.homeLoadingComplated();
    // });
    Db.ref('/chanells')
      .once('value')
      .then(snapshot => {
        var chanell = [];
        snapshot.forEach(items => {
          items.forEach(item => {
            chanell.push({...item.val(), id: item.key});
          });
        });

        setChanells(chanell);
      })
      .then(() => {
        ConfigStore.homeLoadingComplated();
        setLoading(false);
      });
  }, []);

  // const renderItem = ({item}) => {
  //   return (
  //     <TouchableOpacity
  //       style={style.ItemContainer}
  //       onPress={() => openStream(item)}>
  //       <Text style={style.item}>{item.name}</Text>
  //     </TouchableOpacity>
  //   );
  // };

  const style = StyleSheet.create({
    content: {
      backgroundColor: theme === 'light' ? '#fff' : '#111B21',
      flex: 1,
    },

    section: {
      marginTop: 10,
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
    </>
  );
};

export default inject(
  'ConfigStore',
  'PlayerStore',
  'ThemeStore',
)(observer(Home));
