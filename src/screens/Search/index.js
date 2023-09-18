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
} from 'react-native';
import {firebase} from '@react-native-firebase/database';
import {observer, inject} from 'mobx-react';
import SearchBar from '../../components/SearchBar';
import Icon from 'react-native-vector-icons/FontAwesome5';

const style = StyleSheet.create({
  content: {
    backgroundColor: '#121212',
    flex: 1,
  },
  container: {
    paddingHorizontal: 10,
  },

  section: {
    marginTop: 30,
    marginBottom: 120,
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
    marginBottom: 10,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
  },
  content_image: {
    height: 55,
    width: 55,
  },
  description_area: {
    marginLeft: 10,
    justifyContent: 'center',
  },
  description_title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  description_subtitle: {
    color: '#6b6d6a',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  right: {
    justifyContent: 'center',
  },
  close_icon: {
    fontSize: 20,
  },

  notRecentContent: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '88%',
  },
  notRecentTitle: {
    color: '#fff',
    fontSize: 19,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  notRecentSubtitle: {
    color: '#ccc',
    fontSize: 13,
  },
});

const Index = props => {
  const [data, setData] = useState([]);
  const [recentSearches, setrecentSearches] = useState([]);

  const reference = firebase
    .app()
    .database(
      'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app/',
    );

  useEffect(() => {}, []);

  const openStream = item => {
    props.PlayerStore.savePlayer(item.name, item.url);
  };

  return (
    <View style={style.content}>
      <View style={style.container}>
        <SearchBar />

        {recentSearches.length > 0 ? (
          <View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section}>
                <View style={style.section_header}>
                  <Text style={style.section_title}>Recent searches</Text>
                </View>

                <View style={style.section_content}>
                  <View style={style.section_item}>
                    <View style={style.left}>
                      <View>
                        <Image
                          style={style.content_image}
                          source={{
                            uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                          }}
                        />
                      </View>
                      <View style={style.description_area}>
                        <Text style={style.description_title}>Kral Pop</Text>
                        <Text style={style.description_subtitle}>Pop ⋅ TR</Text>
                      </View>
                    </View>
                    <View style={style.right}>
                      <Icon
                        name="times"
                        color={'#6b6d6a'}
                        size={20}
                        style={style.close_icon}
                      />
                    </View>
                  </View>
                  <View style={style.section_item}>
                    <View style={style.left}>
                      <View>
                        <Image
                          style={style.content_image}
                          source={{
                            uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                          }}
                        />
                      </View>
                      <View style={style.description_area}>
                        <Text style={style.description_title}>Kral Pop</Text>
                        <Text style={style.description_subtitle}>Pop ⋅ TR</Text>
                      </View>
                    </View>
                    <View style={style.right}>
                      <Icon
                        name="times"
                        color={'#6b6d6a'}
                        size={20}
                        style={style.close_icon}
                      />
                    </View>
                  </View>

                  <View style={style.section_item}>
                    <View style={style.left}>
                      <View>
                        <Image
                          style={style.content_image}
                          source={{
                            uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                          }}
                        />
                      </View>
                      <View style={style.description_area}>
                        <Text style={style.description_title}>Kral Pop</Text>
                        <Text style={style.description_subtitle}>Pop ⋅ TR</Text>
                      </View>
                    </View>
                    <View style={style.right}>
                      <Icon
                        name="times"
                        color={'#6b6d6a'}
                        size={20}
                        style={style.close_icon}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        ) : (
          <View style={style.notRecentContent}>
            <Text style={style.notRecentTitle}>Play what you love</Text>
            <Text style={style.notRecentSubtitle}>
              Search for radio name and more.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default inject('PlayerStore')(observer(Index));
