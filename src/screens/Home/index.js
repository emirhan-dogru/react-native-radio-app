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
import {observer, inject} from 'mobx-react';
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../config/Db';
import {convertFirstLetterToUpperCase} from '../../helpers';

const Home = props => {
  const [chanells, setChanells] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Db.ref('/chanells').on('value', snapshot => {
      var chanell = [];
      snapshot.forEach(items => {
        items.forEach(item => {
          chanell.push(item.val());
        });
      });

      setChanells(chanell);
    });

    Db.ref('/categories').on('value', snapshot => {
      var category = [];

      snapshot.forEach(c_item => {
        category.push({...c_item.val(), id: c_item.key});
      });

      setCategories(category);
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

  const renderChanells = ({item}) => {
    return (
      <TouchableOpacity style={style.section_item}>
        <View style={style.left}>
          <View>
            <Image
              style={style.content_image}
              source={{
                uri: item.image,
              }}
            />
          </View>
          <View style={style.description_area}>
            <Text style={style.description_title}>{item.title}</Text>
            <Text style={style.description_subtitle}>
              {categories
                .filter(c => c.id === item.category_id)
                .map(c => (
                  <Text key={c.id}>
                    {convertFirstLetterToUpperCase(c.title)} ⋅{' '}
                    {c.country.toUpperCase()}
                  </Text>
                ))}
            </Text>
          </View>
        </View>
        <View style={style.right}>
          <Icon name="heart-o" color={'#6b6d6a'} size={20} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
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
  );
};

const style = StyleSheet.create({
  content: {
    backgroundColor: '#CFD8DC',
    flex: 1,
  },
  container: {
    // paddingHorizontal: 10,
  },
  header: {
    paddingVertical: 20,
    backgroundColor: 'purple',
    paddingHorizontal: 10,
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
    color: '#fff',
    fontWeight: '900',
  },
  section: {
    marginTop: 10,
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
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
  },
  content_image: {
    height: 50,
    width: 50,
    borderRadius: 200,
  },
  description_area: {
    marginLeft: 15,
    justifyContent: 'center',
  },
  description_title: {
    color: '#000',
    fontSize: 17,
    fontWeight: '700',
  },
  description_subtitle: {
    color: '#6b6d6a',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  right: {
    justifyContent: 'center',
    paddingRight: 5,
  },
});

export default inject('PlayerStore')(observer(Home));
