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
import Icon from 'react-native-vector-icons/FontAwesome';
import Db from '../../../config/Db';
import {convertFirstLetterToUpperCase} from '../../../helpers';
import LinearGradient from 'react-native-linear-gradient';
import RadioList from '../../../components/radioList';

const style = StyleSheet.create({
  content: {
    backgroundColor: '#CFD8DC',
    flex: 1,
  },
  container: {
    paddingHorizontal: 10,
  },
  header: {
    paddingVertical: 20,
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
    color: '#000',
    fontWeight: '900',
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
    color: '#000',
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
    paddingRight: 5,
  },
});

const Index = props => {
  const [chanells, setChanells] = useState([]);
  const {id, title, country, color} = props.route.params;

  useEffect(() => {
    Db.ref('/chanells/' + id).on('value', snapshot => {
      var chanell = [];
      snapshot.forEach(item => {
        chanell.push({...item.val(), id: item.key});
      });
      setChanells(chanell);
    });
  }, []);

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
      <View style={[style.header, {backgroundColor: color}]}>
        <View style={style.header_top}>
          <Icon
            name="arrow-left"
            color={'#fff'}
            style={style.search_icon}
            size={20}
          />
          <Icon
            name="share-alt"
            color={'#fff'}
            style={style.search_icon}
            size={20}
          />
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={[color, '#fff']}>
          <View
            style={[style.header_content, {backgroundColor: 'transparent'}]}>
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
    </View>
  );
};

export default inject('PlayerStore')(observer(Index));
