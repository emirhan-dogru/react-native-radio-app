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
import Header from '../../components/Header';

const Home = props => {
  const [data, setData] = useState([]);

  const reference = firebase
    .app()
    .database(
      'https://radioapp-bbf71-default-rtdb.europe-west1.firebasedatabase.app/',
    );

  useEffect(() => {
    reference.ref('/data').on('value', snapshot => {
      var data = [];
      snapshot.forEach(item => {
        data.push(item.val());
      });
      setData(data);
    });
  }, []);

  const openStream = item => {
    props.PlayerStore.savePlayer(item.name, item.url);
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={style.ItemContainer}
        onPress={() => openStream(item)}>
        <Text style={style.item}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={style.content}>
      <View style={style.container}>
        <Header />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}>
        <View style={style.container}>
          <View style={style.ItemTopContainer}>
            <FlatList data={data} renderItem={renderItem} numColumns={2} />
          </View>
        </View>
        <View style={style.section}>
          <View style={style.section_header}>
            <Text style={style.section_title}>Pop</Text>
          </View>

          <View style={style.section_content}>
            <ScrollView
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>

        <View style={style.section}>
          <View style={style.section_header}>
            <Text style={style.section_title}>Kaldığın yerden devam et</Text>
          </View>

          <View style={style.section_content}>
            <ScrollView
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>
              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.recent_list_section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>

        <View style={style.section}>
          <View style={style.section_header}>
            <Text style={style.section_title}>En çok dinlenenler</Text>
          </View>

          <View style={style.section_content}>
            <ScrollView
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={style.section_content_image}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>

        <View style={style.section}>
          <View style={style.section_header}>
            <Text style={style.section_title}>Senin için önerilenler</Text>
          </View>

          <View style={style.section_content}>
            <ScrollView
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}>
              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Hayat Tarzı ve Sağlık
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>TR</Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>

              <View style={style.section_content_item}>
                <Image
                  source={{
                    uri: 'https://pbs.twimg.com/media/EleinqXWkAA4wMh.jpg',
                  }}
                  style={[
                    style.section_content_image,
                    style.recommend_you_section_content_image,
                  ]}
                />
                <View style={style.section_content_info}>
                  <Text style={style.section_content_item_category_title}>
                    Müzik
                  </Text>
                  <Text style={style.section_content_item_title}>Kral Pop</Text>
                  <Text style={style.section_content_item_description}>
                    Turkey
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  content: {
    flex: 1,
  },
  content: {
    backgroundColor: '#121212',
    flex: 1,
  },
  container: {
    paddingHorizontal: 10,
  },

  ItemTopContainer: {
    marginTop: 30,
  },
  ItemContainer: {
    flex: 1,
    marginBottom: 10,
    borderWidth: 0,
    marginHorizontal: 4,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
    backgroundColor: '#434748',
  },
  item: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
  },

  section: {
    paddingVertical: 20,
  },
  section_header: {
    paddingBottom: 20,
    paddingLeft: 20,
  },
  section_title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
  },

  section_content: {
    flexDirection: 'row',
  },
  section_content_item: {
    paddingLeft: 17,
  },
  section_content_info: {
    paddingVertical: 10,
  },
  section_content_item_title: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 13,
  },

  section_content_item_description: {
    color: '#6a6a6a',
    fontWeight: '700',
    fontSize: 13,
  },
  section_content_image: {
    width: 140,
    height: 140,
  },

  recent_list_section_content_image: {
    width: 115,
    height: 115,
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
});

export default inject('PlayerStore')(observer(Home));
